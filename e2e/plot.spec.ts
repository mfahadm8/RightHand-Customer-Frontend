// Buyer opens a shared plot link from WhatsApp on a phone: catalog MP-13, KM-12 (journey J11).
import { expect, test } from "@playwright/test";
import snapshot from "../src/test/contract/backend-plot-link.json" with { type: "json" };
import { readQr } from "./helpers/qr";

const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64");

test.beforeEach(async ({ context }) => {
  await context.route("https://server.arcgisonline.com/**", (r) => r.fulfill({ contentType: "image/png", body: PIXEL }));
  await context.route("https://wayback.maptiles.arcgis.com/**", (r) => r.fulfill({ contentType: "image/png", body: PIXEL }));
  await context.route("**/p/FH-C-14/test-estate-abc123/plot.json", (r) => r.fulfill({ json: snapshot }));
});

test("plot page works with no login and fits a 360 px phone", async ({ page }) => {
  await page.goto("/p/FH-C-14/test-estate-abc123?src=wa");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plot C-14");
  await expect(page.getByText(/Possession: yes · confirmed/)).toBeVisible();
  await expect(page.getByText(/Not a legal title/)).toBeVisible();
  await expect(page.getByTestId("whatsapp-button")).toHaveAttribute("href", /^https:\/\/wa\.me\/920000000000\?text=/);
  await expect(page.getByTestId("directions-button")).toHaveAttribute("href", /google\.com\/maps\/dir/);
  // Distances in km, never metres; a plot pin not yet confirmed says nothing about "approximate".
  await expect(page.getByText("0.1 km")).toHaveCount(2); // park 142 m, gate 110 m
  await expect(page.getByText("0.2 km")).toBeVisible(); // mosque 163 m
  await expect(page.getByText(/ m$|approximate|not yet confirmed/i)).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  for (const id of ["whatsapp-button", "directions-button"]) {
    const box = (await page.getByTestId(id).boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
});

test("spec 0051: anchors come first in Nearby, by name", async ({ page }) => {
  const anchored = { ...snapshot, anchors: [{ name: "Faisal Jewel", m: 640 }, { name: "Main gate", m: 1210 }] };
  await page.route("**/p/FH-C-14/test-estate-abc123/plot.json", (r) => r.fulfill({ json: anchored }));
  await page.goto("/p/FH-C-14/test-estate-abc123?src=wa");
  const rows = page.getByRole("heading", { name: "Nearby" }).locator("xpath=following-sibling::dl[1]").locator("dt");
  await expect(rows).toHaveText(["Faisal Jewel", "Main gate", /park/i, /mosque/i]); // the plan's "Main gate" shows once
  await expect(page.getByText("1.2 km")).toBeVisible();
  await page.getByRole("heading", { name: "Nearby" }).scrollIntoViewIfNeeded();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/plot-nearby-anchors.png` });
});

test("a missing plot link says so instead of a blank page", async ({ page }) => {
  await page.goto("/p/FH-C-99/nobody-000000");
  await expect(page.getByRole("alert")).toContainText("This plot link isn't available");
});

test("a paused plot link (backend shape, directions null) shows the plot and a paused note, no crash", async ({ page }) => {
  const paused = { ...snapshot, business: null, tap_url: null, map_url: null, paused: true, directions: null };
  await page.route("**/p/FH-C-14/test-estate-abc123/plot.json", (r) => r.fulfill({ json: paused }));
  await page.goto("/p/FH-C-14/test-estate-abc123?src=wa");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plot C-14");
  await expect(page.getByRole("status")).toHaveText("This plot page is paused. Ask the dealer who sent it for a fresh link.");
  await expect(page.getByTestId("directions-button")).toHaveCount(0);
  await expect(page.getByTestId("whatsapp-button")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

const TILE = "/m/faisal-hills/0123456789abcdef.json";
const square = (lng: number, lat: number) => [Math.round(lng * 1e6), Math.round(lat * 1e6), 100, 0, 0, 80, -100, 0];
const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, areas: [], pins: {},
  blocks: [{ b: "C", count: 2, hull: square(72.7684, 33.6970) }],
  outlines: [{ b: "C", o: square(72.7684, 33.6970).map((n, i) => (i > 1 ? n * 5 : n)) }],
  tiles: [{ x: 46015, y: 26245, url: TILE }], landmarks: [{ kind: "mosque", name: "Jamia Masjid", lat: 33.6975, lng: 72.769 }],
  anchors: [{ name: "Main gate", block: null, lat: 33.6968, lng: 72.7686 }] };
const plots = [{ c: "FH-C-14", n: "14", o: square(72.76866, 33.69717) }, { c: "FH-C-15", n: "15", o: square(72.7688, 33.69717) }];

test("the society map opens on its small tiles: block outline, amenities, then plot numbers (spec 0030)", async ({ page }) => {
  const hits: string[] = [];
  await page.route("**/m/faisal-hills/**", (r) => (hits.push(new URL(r.request().url()).pathname),
    r.fulfill({ json: r.request().url().endsWith("map.json") ? index : { v: 3, plots } })));
  const shared = { ...snapshot, map_url: "/m/faisal-hills/aaaaaaaaaaaaaaaa.json" }; // shared before spec 0030
  await page.route("**/p/FH-C-14/test-estate-abc123/plot.json", (r) => r.fulfill({ json: shared }));
  await page.goto("/p/FH-C-14/test-estate-abc123");
  await page.getByTestId("open-map").click();
  await expect(page.locator(".society-label")).toHaveText(["15"]); // its own plot carries the pin instead
  await expect(page.locator(".leaflet-tooltip", { hasText: "Main gate" })).toBeVisible(); // spec 0051: anchors always named
  await expect(page.locator(".block-mark")).toHaveText("BLOCK C"); // the block's name, faint inside it
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/map-block-mark.png` });
  expect(new Set(hits)).toEqual(new Set(["/m/faisal-hills/map.json", TILE])); // the old snapshot's map_url still finds map.json
});

test("spec 0051: events reach /e.gif, and the page works when e.gif fails and location is denied", async ({ page, context }) => {
  const sent: string[] = [];
  await context.route("**/e.gif?**", (r) => (sent.push(new URL(r.request().url()).search), r.abort()));
  await page.goto("/p/FH-C-14/test-estate-abc123/?r=Ab12Cd&s=wa");
  const ask = page.getByRole("button", { name: "See how far this plot is from you" });
  await ask.click(); // no permission granted: the phone says no
  await expect(page.getByTestId("location-bar")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plot C-14");
  await expect.poll(() => sent.find((q) => q.startsWith("?k=open&"))).toMatch(/^\?k=open&p=FH-C-14&d=test-estate-abc123&r=Ab12Cd&s=wa&v=[0-9A-Za-z]{8}&m=Android&tz=/);
  expect(sent.some((q) => q.startsWith("?k=loc"))).toBe(false);
});

test("spec 0051: the society map has no dealer, so it sends no events", async ({ page, context }) => {
  const sent: string[] = [];
  await context.route("**/e.gif?**", (r) => (sent.push(new URL(r.request().url()).search), r.abort()));
  await page.route("**/m/faisal-hills/**", (r) => r.fulfill({ json: r.request().url().endsWith("map.json") ? index : { v: 3, plots } }));
  await page.goto("/faisal-hills/?plot=FH-C-14");
  await expect(page.getByRole("heading", { name: "Faisal Hills map" })).toBeVisible(); // the map index loaded: open used to go here
  await expect(page.getByRole("button", { name: "Zoom in" })).toBeVisible();
  await page.waitForTimeout(1000);
  expect(sent).toEqual([]);
  // The map is built once: rebuilt on every render, its photos never showed (2026-12-15).
  const built = () => page.evaluate(() => (document.querySelector(".leaflet-container") as unknown as { _leaflet_id: number })._leaflet_id);
  const first = await built();
  await page.waitForTimeout(1000);
  expect(await built()).toBe(first);
  expect(await page.locator(".leaflet-tile-loaded").count()).toBeGreaterThan(0);
  await expect(page).toHaveURL(/\?plot=FH-C-14$/);
});

test("a society opens on its outline; plots load only once zoomed in (Fahad 2026-12-15)", async ({ page }) => {
  const hits: string[] = [];
  await page.route("**/m/faisal-hills/**", (r) => (hits.push(new URL(r.request().url()).pathname),
    r.fulfill({ json: r.request().url().endsWith("map.json") ? index : { v: 3, plots } })));
  await page.goto("/faisal-hills");
  await expect(page.getByRole("button", { name: "Zoom in" })).toBeVisible();
  await page.waitForTimeout(800);
  expect(hits.filter((h) => !h.endsWith("/listings.json"))).toEqual(["/m/faisal-hills/map.json"]); // the outline only (spec 0054 pins come from listings.json)
  for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "Zoom in" }).click();
  await expect.poll(() => hits).toContain(TILE);
});

test("the title switches society in one tap (Fahad 2026-12-15)", async ({ page }) => {
  const other = { ...index, society: { id: "multi-gardens-b17", name: "Multi Gardens B-17", prefix: "MG" } };
  await page.route("**/m/societies.json", (r) => r.fulfill({ json: { societies: [
    { id: "faisal-hills", name: "Faisal Hills", city: "Islamabad", live: true },
    { id: "multi-gardens-b17", name: "Multi Gardens B-17", city: "Islamabad", live: true },
    { id: "dha", name: "DHA", live: false }] } }));
  await page.route("**/m/faisal-hills/**", (r) => r.fulfill({ json: r.request().url().endsWith("map.json") ? index : { v: 3, plots } }));
  await page.route("**/m/multi-gardens-b17/**", (r) => r.fulfill({ json: r.request().url().endsWith("map.json") ? other : { v: 3, plots: [] } }));
  await page.goto("/faisal-hills");
  await page.getByTestId("society-switch").click();
  await expect(page.getByTestId("society-hits").getByRole("button")).toHaveText([/Faisal Hills/, /Multi Gardens B-17/, /DHA/]);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/society-switch.png` });
  await page.getByRole("button", { name: /Multi Gardens B-17/ }).click();
  await expect(page).toHaveURL(/\/multi-gardens-b17$/);
  await expect(page.getByRole("heading", { name: "Multi Gardens B-17 map" })).toBeVisible();
});

test("a society with no traced plan shows each block's edge from its plots (Fahad 2026-12-15)", async ({ page }) => {
  await page.route("**/m/faisal-hills/**", (r) => r.fulfill({ json: r.request().url().endsWith("map.json") ? { ...index, outlines: [], blocks: [{ b: "C", count: 2, hull: square(72.7684, 33.6970).map((n, i) => (i > 1 ? n * 60 : n)) }] } : { v: 3, plots } }));
  await page.goto("/faisal-hills");
  await expect(page.locator(".block-mark")).toHaveText(["BLOCK C"]); // named over its edge, as an official line is
});

test("then-and-now opens full screen and closes", async ({ page }) => {
  await page.goto("/p/FH-C-14/test-estate-abc123");
  await page.getByRole("button", { name: "Full screen" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const box = (await dialog.boundingBox())!;
  expect(box.width).toBe(360);
  await expect(dialog.getByRole("slider")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page.getByRole("button", { name: "Full screen" }).click();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("spec 0036: every plot picture carries a QR to this plot page with s=qr and the link's r (Fahad 2026-12-17)", async ({ page }) => {
  await page.route("**/m/faisal-hills/**", (r) => r.fulfill({ json: r.request().url().endsWith("map.json") ? index : { v: 3, plots } }));
  await page.route("**/p/FH-C-14/test-estate-abc123/plot.json", (r) => r.fulfill({ json: { ...snapshot, map_url: "/m/faisal-hills/map.json" } }));
  await page.goto("/p/FH-C-14/test-estate-abc123/?r=Hk2Lp8&s=fb#make");
  for (const size of ["status", "feed", "square"]) {
    const img = page.getByTestId(`make-${size}`);
    await expect(img).toBeVisible({ timeout: 20_000 });
    expect(await readQr(img)).toBe("http://localhost:5180/p/FH-C-14/test-estate-abc123/?s=qr&r=Hk2Lp8");
  }
});
