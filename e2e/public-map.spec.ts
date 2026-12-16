// Spec 0054: Gold dealers' public listings on `/<society>`, from a mocked `m/<society>/listings.json`.
import { expect, test, type Page } from "@playwright/test";

const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64");
const TILE = "/m/faisal-hills/0123456789abcdef.json", SHARD = "/m/faisal-hills/1111111111111111.json";
const square = (lng: number, lat: number, d = 100) => [Math.round(lng * 1e6), Math.round(lat * 1e6), d, 0, 0, d * 0.8, -d, 0];
const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, areas: [], pins: {}, blocks: [],
  outlines: [{ b: "C", o: square(72.7676, 33.6964, 1500) }], tiles: [{ x: 46015, y: 26245, b: ["C"], url: TILE }], landmarks: [], anchors: [], search: { "14": SHARD } };
const plots = [{ c: "FH-C-14", n: "14", s: "40x80", o: square(72.76866, 33.69717) }];
const today = new Date().toISOString().slice(0, 10);
const card = { plot: "FH-C-14", block: "Block C", size: "10 marla", deal: "sale", confirmed: today };
const dealer = (handle: string, name: string, more: object) => ({ handle, name, phone_display: "0300 0000000", wa: "https://wa.me/920000000000", cards: [{ ...card, ...more }] });
const listings = { society: "faisal-hills", updated: today, dealers: [dealer("ali-estate", "Ali Estate", { demand: 15_000_000 }), dealer("noor-homes", "Noor Homes", {})] };

async function serve(page: Page, file: object | null) {
  const asked: string[] = [];
  page.on("request", (r) => asked.push(r.url()));
  await page.context().route("https://server.arcgisonline.com/**", (r) => r.fulfill({ contentType: "image/png", body: PIXEL }));
  await page.route("**/m/faisal-hills/**", (r) => {
    const path = new URL(r.request().url()).pathname;
    if (path.endsWith("listings.json")) return file ? r.fulfill({ json: file }) : r.fulfill({ status: 404, body: "" });
    return r.fulfill({ json: path.endsWith("map.json") ? index : path === SHARD ? { v: 1, plots: [{ c: "FH-C-14", n: "14", b: "C", s: "40x80", ll: [33.69721, 72.76871] }] } : { v: 3, plots } });
  });
  await page.route("**/e.gif?*", (r) => r.fulfill({ contentType: "image/gif", body: PIXEL }));
  return asked;
}
const events = (asked: string[], k: string) => asked.filter((u) => u.includes(`/e.gif?k=${k}&`));

test("a gold pin per plot; its sheet lists each dealer with WhatsApp; events carry d (AC 5)", async ({ page }) => {
  const asked = await serve(page, listings);
  await page.goto("/faisal-hills");
  await expect(page.locator(".dealer-pin")).toHaveText("10 marla · 1.5 crore");
  await page.locator(".dealer-pin").click();
  const sheet = page.getByTestId("public-sheet");
  await expect(sheet).toContainText("Plot C-14");
  await expect(page.getByTestId("public-offer")).toHaveCount(2);
  await expect(page.getByTestId("public-offer").nth(1)).toContainText("Noor Homes10 marla · call for price");
  await expect.poll(() => events(asked, "plot").map((u) => new URL(u).searchParams.get("d"))).toEqual(["ali-estate", "noor-homes"]);
  const wa = page.getByTestId("public-offer").first().getByRole("link");
  await expect(wa).toHaveAttribute("href", "https://wa.me/920000000000?text=Hi%2C%20I'm%20interested%20in%20plot%20FH-C-14");
  expect((await wa.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/public-pins.png` });
  await page.context().route("https://wa.me/**", (r) => r.abort());
  await wa.click();
  await expect.poll(() => events(asked, "wa").some((u) => /d=ali-estate.*&p2=FH-C-14/.test(u))).toBe(true);
});

test("without listings.json the page is the plain map: no pins, no error, no events (AC 5)", async ({ page }) => {
  const asked = await serve(page, null);
  await page.goto("/faisal-hills");
  await expect(page.locator(".leaflet-container")).toBeVisible();
  await expect.poll(() => asked.some((u) => u.endsWith("/m/faisal-hills/listings.json"))).toBe(true);
  await page.waitForTimeout(500);
  await expect(page.locator(".dealer-pin")).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);
  expect(asked.filter((u) => u.includes("/e.gif"))).toEqual([]);
});

test("the plot sheet's one dealer button opens the portal's prefilled form through sign-up (AC 6)", async ({ page }) => {
  await serve(page, null);
  await page.goto("/faisal-hills?plot=FH-C-14");
  const add = page.getByTestId("map-dealer");
  await expect(add).toHaveAttribute("href", "https://admin.righthand.pk/signup?next=%2Flistings%2Fnew%3Fplot%3DFH-C-14%26society%3Dfaisal-hills");
  expect((await add.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  // The sheet scrolls up and down only: nothing pokes out sideways (a stray scroll bar on the live map).
  const sheet = page.getByTestId("map-grab").locator("..");
  expect(await sheet.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
});

test("the plot sheet: four buttons in one row, and a handle that drags (down folds, down closes, up opens)", async ({ page }) => {
  await serve(page, null);
  await page.goto("/faisal-hills?plot=FH-C-14");
  const grab = page.getByTestId("map-grab");
  await expect(page.getByTestId("map-dealer")).toBeVisible();
  const row = await Promise.all(["map-directions", "map-tab-share"].map(async (id) => (await page.getByTestId(id).boundingBox())!));
  expect(row[0].y).toBe(row[1].y); // one row, same size
  expect(row[0].width).toBe(row[1].width);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sheet-open.png` });
  await page.getByTestId("map-tab-share").click();
  await expect(page.getByTestId("map-share-link")).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sheet-share.png` });
  const swipe = async (dy: number) => {
    const b = (await grab.boundingBox())!;
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2 + dy, { steps: 6 });
    await page.mouse.up();
  };
  await swipe(100);
  await expect(grab).toHaveAttribute("aria-expanded", "false");
  expect((await page.getByTestId("plot-sheet").boundingBox())!.height).toBeLessThan(150);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sheet-folded.png` });
  await swipe(-80);
  await expect(page.getByTestId("map-dealer")).toBeVisible();
  await swipe(100);
  await swipe(100);
  await expect(page.getByTestId("plot-sheet")).toHaveCount(0);
  await expect(page.getByTestId("map-key")).toBeVisible();
});
