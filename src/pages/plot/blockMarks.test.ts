import { describe, expect, it } from "vitest";
import { blockMark, boxOf, centroid, clip, overlaps } from "./blockMarks";

describe("block marks", () => {
  it("names blocks the way dealers say them", () => {
    expect(blockMark("A")).toBe("BLOCK A");
    expect(blockMark("Executive")).toBe("EXECUTIVE BLOCK");
    expect(blockMark("B Extension")).toBe("B EXTENSION");
  });

  it("puts the mark in the middle of the part of the block on screen", () => {
    const square: [number, number][] = [[-50, -50], [50, -50], [50, 50], [-50, 50]];
    const { at, area } = centroid(clip(square, [0, 0, 100, 100]));
    expect(Math.round(area)).toBe(2500);
    expect(at.map(Math.round)).toEqual([25, 25]);
    expect(clip(square, [200, 200, 300, 300])).toEqual([]);
  });

  it("two names never touch: the second is dropped", () => {
    const a = boxOf([100, 100], 24, "BLOCK A"), b = boxOf([160, 104], 24, "EXECUTIVE BLOCK");
    expect(overlaps(a, b)).toBe(true);
    expect(overlaps(a, boxOf([100, 200], 24, "BLOCK B"))).toBe(false);
  });
});
