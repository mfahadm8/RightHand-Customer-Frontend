/// <reference types="vitest/config" />
import fs from "node:fs";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** Inlines scripts/listing-prefetch.js into index.html with the API base from VITE_API_BASE_URL. */
const listingPrefetch = (apiBase: string): Plugin => ({
  name: "listing-prefetch",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => {
      const source = fs
        .readFileSync(path.resolve(__dirname, "scripts/listing-prefetch.js"), "utf8")
        .replace(/^\s*\/\/.*\n/gm, "")
        .replace("__API_BASE__", JSON.stringify(apiBase).replace(/</g, "\\u003c"));
      return html.replace("<!--listing-prefetch-->", `<script>${source.trim()}</script>`);
    },
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), listingPrefetch(env.VITE_API_BASE_URL ?? "")],
    resolve: {
      alias: [{ find: "@", replacement: path.resolve(__dirname, "./src") }],
    },
    test: {
      environment: "jsdom",
      include: ["src/**/*.test.{ts,tsx}"],
      css: false,
    },
  };
});
