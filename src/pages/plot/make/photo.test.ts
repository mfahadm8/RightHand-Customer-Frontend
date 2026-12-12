import { describe, expect, it } from "vitest";
import { photoTiles } from "./photo";

describe("photoTiles", () => {
  it("covers the circle around the plot with tiles whose corners hold it", () => {
    const tiles = photoTiles([33.7075, 72.8016], 300, 18, "t/{z}/{x}/{y}");
    expect(tiles.length).toBeGreaterThanOrEqual(16);
    expect(tiles.length).toBeLessThanOrEqual(36);
    expect(tiles.some((t) => t.nw[0] <= 72.8016 && t.ne[0] >= 72.8016 && t.sw[1] <= 33.7075 && t.nw[1] >= 33.7075)).toBe(true);
    expect(tiles[0].url).toMatch(/^t\/18\/\d+\/\d+$/);
  });
});
