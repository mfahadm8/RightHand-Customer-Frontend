import { describe, expect, it } from "vitest";
import { outlinePoints, tilesFor, toPixel , fitZoom } from "./tiles";

describe("plot tiles", () => {
  it("places the centre in the middle of the box", () => {
    const centre: [number, number] = [33.6964, 72.7689];
    expect(outlinePoints([[72.7689, 33.6964]], centre, 19, 360, 250)).toBe("180.0,125.0");
  });

  it("covers the box with whole tiles and no gaps", () => {
    const tiles = tilesFor("t/{z}/{y}/{x}", [33.6964, 72.7689], 19, 360, 250);
    expect(tiles.length).toBeGreaterThanOrEqual(4);
    expect(tiles.length).toBeLessThanOrEqual(6);
    expect(Math.min(...tiles.map((t) => t.left))).toBeLessThanOrEqual(0);
    expect(Math.max(...tiles.map((t) => t.left + 256))).toBeGreaterThanOrEqual(360);
    expect(tiles[0].url).toMatch(/^t\/19\/\d+\/\d+$/);
  });

  it("matches the tile scheme at zoom 0", () => {
    expect(toPixel(0, 0, 0)).toEqual([128, 128]);
  });
});

describe("fitZoom", () => {
  it("keeps a small plot at the deepest zoom and fits a big site further out", () => {
    const box = (m: number) => [[72.8, 33.7], [72.8 + m / 92_600, 33.7], [72.8 + m / 92_600, 33.7 + m / 110_540], [72.8, 33.7]];
    expect(fitZoom(box(20), 33.7, 250, 18)).toBe(18);
    expect(fitZoom(box(400), 33.7, 250, 18)).toBeLessThan(16);
  });
});
