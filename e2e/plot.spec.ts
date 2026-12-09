// Buyer opens a shared plot link from WhatsApp on a phone: catalog MP-13, KM-12 (journey J11).
import { expect, test } from "@playwright/test";
import snapshot from "../src/test/contract/backend-plot-link.json" with { type: "json" };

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
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  for (const id of ["whatsapp-button", "directions-button"]) {
    const box = (await page.getByTestId(id).boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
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
