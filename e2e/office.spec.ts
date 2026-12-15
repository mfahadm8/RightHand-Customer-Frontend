// Spec 0057: an office's subdomain, `<name>.<root>`, with mocked `s/<name>/site.json` and dealers' stock files.
// The fake host is `<name>.localhost` (VITE_SUBDOMAIN_ROOT=localhost in playwright.config.ts).
import { expect, test, type Page } from "@playwright/test";

const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64");
const TILE = "/m/faisal-hills/0123456789abcdef.json", SHARD = "/m/faisal-hills/1111111111111111.json";
const square = (lng: number, lat: number, d = 100) => [Math.round(lng * 1e6), Math.round(lat * 1e6), d, 0, 0, d * 0.8, -d, 0];
const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, areas: [], pins: {}, blocks: [],
  outlines: [{ b: "C", o: square(72.7676, 33.6964, 1500) }, { b: "A", o: square(72.7700, 33.6964, 1500) }],
  tiles: [{ x: 46015, y: 26245, b: ["C"], url: TILE }], landmarks: [], anchors: [], search: { "14": SHARD } };
const plots = [{ c: "FH-C-14", n: "14", s: "40x80", o: square(72.76866, 33.69717) }];
const today = new Date().toISOString().slice(0, 10);
const stock = (name: string, num: string, code: string, block: string, more: object = {}) => ({ v: 1, map: true, society: "Faisal Hills", updated: today,
  business: { name, phone: `+92${num}`, phone_display: `0${num}`, logo_url: null, whatsapp_url: `https://wa.me/92${num}` },
  plots: [{ code, block, size: "10 marla", deal: "sale", features: [], confirmed: today, wa: `https://wa.me/92${num}?text=${code}`, society: "faisal-hills", ...more }] });
const stocks: Record<string, object> = {
  "ali-estate": stock("Ali Estate", "3001111111", "L12", "C Block", { plot: "FH-C-14", demand: 12_500_000 }),
  "noor-homes": stock("Noor Homes", "3002222222", "N7", "A Block"),
};
const site = { name: "test-office", title: "Test Office", dealers: ["ali-estate", "noor-homes", "gone-dealer"] };
const OFFICE = "http://test-office.localhost:5180";

async function serve(page: Page, siteFile: object | null = site) {
  const asked: string[] = [];
  page.on("request", (r) => asked.push(r.url()));
  await page.context().route("https://server.arcgisonline.com/**", (r) => r.fulfill({ contentType: "image/png", body: PIXEL }));
  await page.route("**/m/faisal-hills/**", (r) => {
    const path = new URL(r.request().url()).pathname;
    if (path.endsWith("listings.json")) return r.fulfill({ status: 404, body: "" });
    return r.fulfill({ json: path.endsWith("map.json") ? index : path === SHARD ? { v: 1, plots: [{ c: "FH-C-14", n: "14", b: "C", s: "40x80", ll: [33.69721, 72.76871] }] } : { v: 3, plots } });
  });
  await page.route("**/s/*/site.json", (r) => (siteFile ? r.fulfill({ json: siteFile }) : r.fulfill({ status: 404, body: "" })));
  await page.route("**/d/*/stock.json", (r) => {
    const body = stocks[new URL(r.request().url()).pathname.split("/")[2]];
    return body ? r.fulfill({ json: body }) : r.fulfill({ status: 404, body: "" });
  });
  await page.route("**/e.gif?*", (r) => r.fulfill({ contentType: "image/gif", body: PIXEL }));
  return asked;
}
const ds = (asked: string[], k: string) => asked.filter((u) => u.includes(`/e.gif?k=${k}&`)).map((u) => new URL(u).searchParams.get("d"));

test("`/` is the office page: every dealer's cards under the office title, each with its own WhatsApp (AC 2, 5)", async ({ page }) => {
  const asked = await serve(page);
  await page.goto(`${OFFICE}/?s=wa`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Test Office");
  const cards = page.getByTestId("my-plot");
  await expect(cards).toHaveCount(2); // the missing third stock file is left out
  await expect(page.getByTestId("plot-dealer")).toHaveText(["Ali Estate", "Noor Homes"]);
  await expect(cards.nth(1)).toHaveAttribute("href", "https://wa.me/923002222222?text=N7");
  await expect.poll(() => ds(asked, "open")).toEqual(["ali-estate", "noor-homes"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  for (const el of [cards.first(), cards.nth(1), page.getByRole("button", { name: /English|Urdu/ })]) expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/office-360.png`, fullPage: true });
  await page.context().route("https://wa.me/**", (r) => r.abort());
  await cards.nth(1).click();
  await expect.poll(() => ds(asked, "wa")).toEqual(["noor-homes"]);
});

test("`/<society>` merges the office dealers' stamps and pins, each with its own number (AC 5)", async ({ page }) => {
  const asked = await serve(page);
  await page.goto(`${OFFICE}/faisal-hills`);
  await expect(page.locator(".dealer-stamp")).toHaveCount(2);
  await expect(page.locator(".dealer-stamp")).toContainText([/Ali Estate03001111111/, /Noor Homes03002222222/]);
  await expect(page.locator(".dealer-pin")).toHaveText("10 marla · 1.25 crore");
  await expect.poll(() => ds(asked, "open")).toEqual(["ali-estate", "noor-homes"]);
  expect(asked.some((u) => u.endsWith("/m/faisal-hills/listings.json"))).toBe(false); // the office's own listings, not the public pins
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/office-map-360.png` });
  await page.locator(".dealer-stamp", { hasText: "Noor Homes" }).click();
  await expect(page.getByTestId("dealer-ask-place")).toHaveAttribute("href", /^https:\/\/wa\.me\/923002222222\?text=/);
  await page.locator(".dealer-pin").click();
  await expect(page.getByTestId("dealer-sheet")).toContainText("Plot C-14");
  await expect(page.getByTestId("dealer-card").getByRole("link")).toHaveAttribute("href", "https://wa.me/923001111111?text=L12");
  await expect.poll(() => ds(asked, "plot")).toEqual(["ali-estate"]);
});

test("a forwarding name sends the buyer to the office's host, same path (AC 3)", async ({ page }) => {
  await serve(page, { name: "ali", forward: "test-office", dealers: [] });
  await page.context().route("https://test-office.localhost/**", (r) => r.fulfill({ contentType: "text/html", body: "<p>office</p>" }));
  await page.goto("http://ali.localhost:5180/faisal-hills?s=wa");
  await expect(page).toHaveURL("https://test-office.localhost/faisal-hills?s=wa");
});

test("a missing site file says not active, on `/` and `/<society>`; other hosts and paths are unchanged", async ({ page }) => {
  const asked = await serve(page, null);
  await page.goto(`${OFFICE}/`);
  await expect(page.getByText("This page is not active.")).toBeVisible();
  await page.goto(`${OFFICE}/faisal-hills`);
  await expect(page.getByText("This page is not active.")).toBeVisible();
  await page.goto(`${OFFICE}/faisal-hills/ali-estate`); // a dealer link works on any host
  await expect(page.locator(".dealer-stamp")).toHaveCount(2);
  const before = asked.length;
  await page.goto("http://map.localhost:5180/faisal-hills"); // a named host is never an office
  await expect(page.locator(".leaflet-container")).toBeVisible();
  expect(asked.slice(before).some((u) => u.includes("/s/"))).toBe(false);
});
