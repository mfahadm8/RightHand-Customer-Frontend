import { defineConfig, devices } from "@playwright/test";

// Buyer pages at phone size against the dev server; backend files are answered by page.route fixtures.
export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: "http://localhost:5180", trace: "off", screenshot: "only-on-failure" },
  projects: [{ name: "phone", use: { ...devices["Pixel 5"], viewport: { width: 360, height: 780 } } }],
  webServer: { command: "npm run dev -- --port 5180 --strictPort", url: "http://localhost:5180", reuseExistingServer: !process.env.CI,
    // spec 0054 "Dealer? Add to my listings"; spec 0057 office hosts are <name>.localhost (Chromium resolves them to this server)
    env: { VITE_PORTAL_URL: "https://portal.example.test", VITE_SUBDOMAIN_ROOT: "localhost" } },
});
