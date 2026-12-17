// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { inlineClarity, inlinePrefetch } from "./vite.config";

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

describe("inlineClarity", () => {
  const source = fs.readFileSync(path.resolve(__dirname, "scripts/clarity.js"), "utf8");
  it("adds nothing without a valid ID", () => {
    for (const id of ["", "abc", "ABCDEF1234", "abc123\"</script>", "a".repeat(21)]) expect(inlineClarity(source, id)).toBe("");
  });
  it("fills a valid ID and waits for window load", () => {
    const out = inlineClarity(source, "abc123xyz0");
    expect(out).toContain('"https://www.clarity.ms/tag/" + i');
    expect(out).toContain('"script", "abc123xyz0")');
    expect(out).toMatch(/^<!--clarity--><script>\(function \(\) \{/);
    expect(out).toContain('addEventListener("load"');
    expect(out).not.toContain("__CLARITY_ID__");
  });
});

describe("Clarity consent regions (decisions 2026-12-17)", () => {
  const source = fs.readFileSync(path.resolve(__dirname, "scripts/clarity.js"), "utf8").replace("__CLARITY_ID__", '"x"');
  const waitsForLoad = (timeZone: string) => {
    const listen = vi.fn();
    const intl = { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone }) }) };
    new Function("addEventListener", "Intl", source)(listen, intl);
    return listen.mock.calls.length > 0;
  };
  it("skips the EEA, UK and Switzerland", () => {
    for (const z of ["Europe/London", "Europe/Zurich", "Europe/Berlin", "Atlantic/Reykjavik", "Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores"])
      expect(waitsForLoad(z), z).toBe(false);
  });
  it("loads elsewhere", () => {
    for (const z of ["Asia/Karachi", "Asia/Dubai", "America/New_York", "Atlantic/Bermuda", ""]) expect(waitsForLoad(z), z).toBe(true);
  });
});
