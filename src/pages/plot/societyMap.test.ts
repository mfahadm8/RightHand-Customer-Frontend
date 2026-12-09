import { afterEach, describe, expect, it, vi } from "vitest";
import { directionsTo, fetchBlocks, fetchPlots, isMapUrl, middle } from "./societyMap";

const square: [number, number][] = [[72.75, 33.71], [72.7502, 33.71], [72.7502, 33.7102], [72.75, 33.7102], [72.75, 33.71]];
const URL_OK = "/m/faisal-hills/0123456789abcdef.json";
const json = (data: unknown) => vi.fn().mockResolvedValue(new Response(JSON.stringify(data)));

describe("society map (spec 0025)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("puts the pin in the middle of a plot and builds a Google Maps directions link", () => {
    expect(middle(square)).toEqual([33.7101, 72.7501]);
    expect(directionsTo([33.7101, 72.7501])).toBe("https://www.google.com/maps/dir/?api=1&destination=33.7101,72.7501");
  });

  it("trusts only a same-site map path", () => {
    expect(isMapUrl(URL_OK)).toBe(true);
    for (const bad of ["https://evil.example/m.json", "/m/Faisal_Hills/0123456789abcdef.json", "", null]) expect(isMapUrl(bad)).toBe(false);
  });

  it("reads the block index and a block's plots, dropping malformed entries", async () => {
    const signal = new AbortController().signal;
    vi.stubGlobal("fetch", json({ blocks: [{ b: "C", box: [1, 2, 3, 4], url: URL_OK }, { b: "X", box: [1], url: "https://evil.example/" }] }));
    expect((await fetchBlocks(URL_OK, signal)).map((b) => b.b)).toEqual(["C"]);
    vi.stubGlobal("fetch", json({ plots: [{ c: "FH-C-1", b: "C", n: "1", o: square }, { c: "FH-C-UA1B2C3", b: "C", n: null, o: square }, { c: "x" }] }));
    expect((await fetchPlots(URL_OK, signal)).map((p) => p.n)).toEqual(["1", null]);
    await expect(fetchPlots("https://evil.example/m.json", signal)).rejects.toThrow();
  });
});
