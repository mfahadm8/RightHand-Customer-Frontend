// Backend spec 0062: the society's streets file loads from plot zoom and is drawn under the plots, named.
import { expect, test } from "@playwright/test";

const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64");
const TILE = "/m/faisal-hills/0123456789abcdef.json", SHARD = "/m/faisal-hills/1111111111111111.json", STREETS = "/m/faisal-hills/2222222222222222.json";
const square = (lng: number, lat: number, d = 100) => [Math.round(lng * 1e6), Math.round(lat * 1e6), d, 0, 0, d * 0.8, -d, 0];
const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, areas: [], pins: {}, blocks: [], outlines: [],
  tiles: [{ x: 46015, y: 26245, b: ["C"], url: TILE }], landmarks: [], anchors: [], search: { "14": SHARD }, streets: STREETS };
const plots = [14, 15, 16].map((n, i) => ({ c: `FH-C-${n}`, n: String(n), s: "40x80", o: square(72.76866 + i * 0.00011, 33.69717) }));
// A 40 ft street below the plots and an unnamed one across them.
const streets = { v: 1, streets: [{ o: [72768500, 33697110, 500, 0], name: "Street 7", w: 12.2 }, { o: [72768830, 33696900, 0, 400] }] };

test("streets load from plot zoom, under the plots, with their names", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (r) => asked.push(new URL(r.url()).pathname));
  await page.context().route("https://server.arcgisonline.com/**", (r) => r.fulfill({ contentType: "image/png", body: PIXEL }));
  await page.route("**/e.gif?*", (r) => r.fulfill({ contentType: "image/gif", body: PIXEL }));
  await page.route("**/m/faisal-hills/**", (r) => {
    const path = new URL(r.request().url()).pathname;
    if (path.endsWith("listings.json")) return r.fulfill({ status: 404, body: "" });
    const shard = { v: 1, plots: [{ c: "FH-C-14", n: "14", b: "C", s: "40x80", ll: [33.69721, 72.76871] }] };
    return r.fulfill({ json: path.endsWith("map.json") ? index : path === SHARD ? shard : path === STREETS ? streets : { v: 3, plots } });
  });
  await page.goto("/faisal-hills?plot=FH-C-14");
  await expect(page.locator(".society-label span", { hasText: "Street 7" })).toBeVisible();
  expect(asked.filter((p) => p === STREETS)).toHaveLength(1);
  await expect(page.locator(".leaflet-streets-pane canvas")).toHaveCount(1);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/streets.png` });
});
