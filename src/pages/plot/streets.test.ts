import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { bandPx, fetchStreets, nameAt } from "./streets";

const FILE = "/m/faisal-hills/00000000000000aa.json";

describe("street lines (backend spec 0062)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reads the streets file, dropping malformed lines, and none without a file", async () => {
    const streets = [{ o: [72769000, 33699000, 1000, 0], name: "Street 1", w: 12.2 }, { o: [1, 2] }, { name: "no line" }];
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ v: 1, streets }))));
    expect(await fetchStreets(FILE)).toEqual([{ o: [[72.769, 33.699], [72.77, 33.699]], name: "Street 1", w: 12.2 }]);
    expect(await fetchStreets(null)).toEqual([]);
    await expect(fetchStreets("https://evil.example/s.json")).rejects.toThrow();
  });

  it("draws a street as wide as it is at the zoom, never thinner than 2 px", () => {
    expect(Math.round(bandPx(12.2, 33.7, 19))).toBe(49); // a 40 ft street close up
    expect(Math.round(bandPx(undefined, 33.7, 19))).toBe(32); // no width: 8 m
    expect(bandPx(12.2, 33.7, 13)).toBe(2);
  });

  it("puts the name on the longest piece, turned along it and never upside down", () => {
    expect(nameAt([{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 100 }])).toEqual({ x: 10, y: 50, deg: 90 });
    expect(nameAt([{ x: 100, y: 10 }, { x: 0, y: 10 }])).toEqual({ x: 50, y: 10, deg: 0 });
    expect(nameAt([{ x: 10, y: 10 }, { x: 0, y: 0 }]).deg).toBe(45);
  });

  it("loads with the map only from plot zoom, by a dynamic import", () => {
    const canvas = readFileSync(join(__dirname, "MapCanvas.tsx"), "utf8");
    expect(canvas).toMatch(/import\("\.\/streets"\)/);
    expect(canvas).not.toMatch(/^import .*\.\/streets"/m);
    expect(canvas).toMatch(/map\.getZoom\(\) < PLOT_ZOOM\) return;\n {6}const url = index\.streets/);
  });
});
