// Spec 0053: a Gold dealer's society map, `/<society>/<handle>`, opened from WhatsApp on a phone.
import { expect, test, type Locator, type Page } from "@playwright/test";
import jsQR from "jsqr";

const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64");
const TILE = "/m/faisal-hills/0123456789abcdef.json", SHARD = "/m/faisal-hills/1111111111111111.json";
const square = (lng: number, lat: number, d = 100) => [Math.round(lng * 1e6), Math.round(lat * 1e6), d, 0, 0, d * 0.8, -d, 0];
const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, areas: [], pins: {}, blocks: [],
  outlines: [{ b: "C", o: square(72.7676, 33.6964, 1500) }, { b: "A", o: square(72.7700, 33.6964, 1500) }],
  tiles: [{ x: 46015, y: 26245, b: ["C"], url: TILE }], landmarks: [], anchors: [], search: { "14": SHARD } };
const plots = [{ c: "FH-C-14", n: "14", s: "40x80", o: square(72.76866, 33.69717) }];
const today = new Date().toISOString().slice(0, 10);
const card = (code: string, block: string, more: object = {}) => ({ code, block, size: "10 marla", deal: "sale", features: [], confirmed: today,
  wa: `https://wa.me/920000000000?text=${code}`, society: "faisal-hills", ...more });
const stock = { v: 1, map: true, society: "Faisal Hills", updated: today,
  business: { name: "Test Estate", phone: "+920000000000", phone_display: "0300 0000000", logo_url: null, whatsapp_url: "https://wa.me/920000000000" },
  plots: [card("L12", "C Block", { plot: "FH-C-14", demand: 12_500_000 }), card("L13", "C Block"), card("L7", "A Block"), card("L8", "Overseas Block")] };

/** The QR a saved picture carries, decoded from its pixels (dev-only jsQR). */
async function readQr(img: Locator) {
  const { w, h, b64 } = await img.evaluate(async (el: HTMLImageElement) => {
    await el.decode();
    const c = document.createElement("canvas");
    [c.width, c.height] = [el.naturalWidth, el.naturalHeight];
    const x = c.getContext("2d")!;
    x.drawImage(el, 0, 0);
    const px = x.getImageData(0, 0, c.width, c.height).data;
    let bin = "";
    for (let i = 0; i < px.length; i += 0x8000) bin += String.fromCharCode(...px.subarray(i, i + 0x8000));
    return { w: c.width, h: c.height, b64: btoa(bin) };
  });
  return jsQR(new Uint8ClampedArray(Buffer.from(b64, "base64")), w, h)?.data ?? null;
}

async function serve(page: Page, withStock = true, body: object = stock) {
  const asked: string[] = [];
  page.on("request", (r) => asked.push(r.url()));
  await page.context().route("https://server.arcgisonline.com/**", (r) => r.fulfill({ contentType: "image/png", body: PIXEL }));
  await page.route("**/m/faisal-hills/**", (r) => {
    const path = new URL(r.request().url()).pathname;
    return r.fulfill({ json: path.endsWith("map.json") ? index : path === SHARD ? { v: 1, plots: [{ c: "FH-C-14", n: "14", b: "C", s: "40x80", ll: [33.69721, 72.76871] }] } : { v: 3, plots } });
  });
  await page.route("**/d/test-estate-abc123/stock.json", (r) => (withStock ? r.fulfill({ json: body }) : r.fulfill({ status: 404, body: "" })));
  await page.route("**/e.gif?*", (r) => r.fulfill({ contentType: "image/gif", body: PIXEL }));
  return asked;
}
const events = (asked: string[], k: string) => asked.filter((u) => u.includes(`/e.gif?k=${k}&`));

test("a stamp per block, a gold pin per plotted card, events with d, fits 360 px with 44 px targets (AC 3, 5, 6)", async ({ page }) => {
  const asked = await serve(page);
  await page.goto("/faisal-hills/test-estate-abc123?r=Ab12Cd&s=wa");
  await expect(page.locator(".dealer-stamp")).toHaveCount(2);
  await expect(page.locator(".dealer-stamp-more")).toHaveText(["+1", "+1"]);
  await expect(page.locator(".dealer-pin")).toHaveText("10 marla · 1.25 crore");
  await expect(page.getByTestId("dealer-more")).toHaveText("+1 more"); // "Overseas Block" is on no block of the map
  await expect.poll(() => events(asked, "open").length).toBe(1);
  expect(events(asked, "open")[0]).toMatch(/d=test-estate-abc123&r=Ab12Cd&s=wa/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  for (const el of [page.getByTestId("dealer-wa"), page.getByTestId("dealer-save"), page.getByTestId("dealer-more"), page.locator(".dealer-stamp").first()])
    expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/e2e-dealer-map-360.png` });

  await page.locator(".dealer-pin").click();
  await expect(page.getByTestId("dealer-sheet")).toContainText("Plot C-14");
  await expect(page.getByTestId("location-bar")).toBeVisible(); // spec 0051 banner on a selected pin
  await expect.poll(() => events(asked, "plot").some((u) => /d=test-estate-abc123.*&p2=FH-C-14/.test(u))).toBe(true);
  await page.locator(".dealer-stamp").first().click();
  await expect(page.getByTestId("dealer-sheet")).toContainText("Block C: 2 plots");
  await expect(page.getByTestId("dealer-ask-place")).toHaveAttribute("href", /^https:\/\/wa\.me\/920000000000\?text=Hi%2C%20I'm%20interested%20in%20plots%20in%20Block%20C$/);
  expect(asked.some((u) => /qrcode/i.test(u))).toBe(false); // the QR library is not loaded with the page
});

test("Save picture makes both sizes whose QR opens this dealer map; the QR library loads only then (AC 4)", async ({ page }) => {
  const asked = await serve(page);
  await page.goto("/faisal-hills/test-estate-abc123?r=Ab12Cd&s=wa");
  await expect(page.locator(".dealer-stamp")).toHaveCount(2);
  expect(asked.some((u) => /qrcode/i.test(u))).toBe(false);
  await page.getByTestId("dealer-save").click();
  const target = "https://map.righthand.pk/faisal-hills/test-estate-abc123?s=qr&r=Ab12Cd"; // the map origin, not the host the page opened on
  for (const [s, size] of [["feed", [1080, 1350]], ["status", [1080, 1920]]] as const) {
    const img = page.getByTestId(`picture-${s}`);
    await expect(img).toBeVisible({ timeout: 20_000 });
    expect(await img.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight])).toEqual(size);
    expect(await readQr(img)).toBe(target); // read back from the saved picture itself
  }
  expect(asked.some((u) => /qrcode/i.test(u))).toBe(true);
});

test("without a stock file the page is the plain public map, with no events (AC 3)", async ({ page }) => {
  const asked = await serve(page, false);
  await page.goto("/faisal-hills/test-estate-abc123");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Faisal Hills map");
  await expect(page.locator(".leaflet-container")).toBeVisible();
  await expect(page.locator(".dealer-stamp")).toHaveCount(0);
  await page.waitForTimeout(500);
  expect(events(asked, "open")).toEqual([]);
});

test("a stock file with no listing in this society is the plain public map, with no events", async ({ page }) => {
  const elsewhere = { ...stock, plots: stock.plots.map((p) => ({ ...p, society: "other-town" })) };
  const asked = await serve(page, true, elsewhere);
  await page.goto("/faisal-hills/test-estate-abc123");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Faisal Hills map");
  await expect(page.locator(".leaflet-container")).toBeVisible();
  await expect.poll(() => asked.some((u) => u.includes("/d/test-estate-abc123/stock.json"))).toBe(true);
  await page.waitForTimeout(500);
  await expect(page.locator(".dealer-stamp")).toHaveCount(0);
  await expect(page.getByTestId("dealer-save")).toHaveCount(0);
  expect(events(asked, "open")).toEqual([]);
});
