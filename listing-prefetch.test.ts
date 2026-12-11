// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { inlinePrefetch } from "./vite.config";

const lf = fs.readFileSync(path.resolve(__dirname, "scripts/listing-prefetch.js"), "utf8");
const crlf = lf.replace(/\r?\n/g, "\r\n");

describe("inlinePrefetch", () => {
  it.each([
    ["LF", lf],
    ["CRLF (Windows checkout)", crlf],
  ])("fills the API base and drops comments in a %s checkout", (_, source) => {
    const out = inlinePrefetch(source, "https://api.example.com");
    expect(out).not.toContain("__API_BASE__");
    expect(out).toContain('String("https://api.example.com")');
    expect(out).not.toMatch(/^\s*\/\//m);
  });
});
