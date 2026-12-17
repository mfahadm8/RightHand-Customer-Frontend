/// <reference types="vitest/config" />
import fs from "node:fs";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** Strips comment lines (LF or CRLF checkouts) and fills every __API_BASE__ with a JSON string. */
export const inlinePrefetch = (source: string, apiBase: string): string =>
  source
    .replace(/^\s*\/\/.*\r?\n/gm, "")
    .replaceAll("__API_BASE__", JSON.stringify(apiBase).replace(/</g, "\\u003c"))
    .trim();

/** Inlines scripts/listing-prefetch.js into index.html with the API base from VITE_API_BASE_URL. */
const listingPrefetch = (apiBase: string): Plugin => ({
  name: "listing-prefetch",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => {
      const raw = fs.readFileSync(path.resolve(__dirname, "scripts/listing-prefetch.js"), "utf8");
      return html.replace("<!--listing-prefetch-->", `<script>${inlinePrefetch(raw, apiBase)}</script>`);
    },
  },
});

/** Microsoft Clarity's tag (decisions 2026-12-17): only for an ID like Clarity's, else nothing at all. */
export const inlineClarity = (source: string, id: string): string =>
  /^[a-z0-9]{6,20}$/.test(id)
    ? `<!--clarity--><script>${source.replace(/^\s*\/\/.*\r?\n/gm, "").replace("__CLARITY_ID__", JSON.stringify(id)).trim()}</script><!--/clarity-->`
    : "";

/** Appends the Clarity tag to the body; scripts/prerender.mjs cuts it from the legal pages. */
const clarity = (id: string): Plugin => ({
  name: "clarity",
  transformIndexHtml: (html) =>
    html.replace("</body>", `${inlineClarity(fs.readFileSync(path.resolve(__dirname, "scripts/clarity.js"), "utf8"), id)}</body>`),
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), listingPrefetch(env.VITE_API_BASE_URL ?? ""), clarity(env.VITE_CLARITY_ID ?? "")],
    // No modulepreload polyfill in the first chunk: every browser a buyer uses supports it (Chrome 66+,
    // Safari 17+, Firefox 115+); an older one only loads the chunks without preloading (spec 0054 budget).
    build: { modulePreload: { polyfill: false } },
    resolve: {
      alias: [
        { find: "@", replacement: path.resolve(__dirname, "./src") },
        // Leaflet's ES module build, so the parts the map never uses are dropped (about 1.7 KB gzip).
        { find: /^leaflet$/, replacement: path.resolve(__dirname, "node_modules/leaflet/dist/leaflet-src.esm.js") },
      ],
    },
    test: {
      environment: "jsdom",
      include: ["src/**/*.test.{ts,tsx}", "listing-prefetch.test.ts"],
      css: false,
      setupFiles: ["src/test/setup.ts"],
    },
  };
});
