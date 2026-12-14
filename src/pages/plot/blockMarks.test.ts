import { describe, expect, it } from "vitest";
import { blockMark, centroid, clip } from "./blockMarks";

describe("block marks", () => {
  it("names blocks the way dealers say them", () => {
    expect(blockMark("A")).toBe("BLOCK A");
    expect(blockMark("Executive")).toBe("EXECUTIVE BLOCK");
  });

  it("puts the mark in the middle of the part of the block on screen", () => {
    const square: [number, number][] = [[-50, -50], [50, -50], [50, 50], [-50, 50]];
    const { at, area } = centroid(clip(square, [0, 0, 100, 100]));
    expect(Math.round(area)).toBe(2500);
    expect(at.map(Math.round)).toEqual([25, 25]);
    expect(clip(square, [200, 200, 300, 300])).toEqual([]);
  });
});
