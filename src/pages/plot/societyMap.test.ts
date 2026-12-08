import { describe, expect, it, vi } from "vitest";
import { directionsTo, fetchSocietyMap, middle } from "./societyMap";

const square: [number, number][] = [[72.75, 33.71], [72.7502, 33.71], [72.7502, 33.7102], [72.75, 33.7102], [72.75, 33.71]];

describe("society map (spec 0024)", () => {
  it("puts the pin in the middle of a plot and builds a Google Maps directions link", () => {
    expect(middle(square)).toEqual([33.7101, 72.7501]);
    expect(directionsTo([33.7101, 72.7501])).toBe("https://www.google.com/maps/dir/?api=1&destination=33.7101,72.7501");
  });

  it("loads only a same-site map file and drops malformed plots", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ plots: [{ c: "FH-C-1", b: "C", n: "1", o: square }, { c: "x" }] })));
    vi.stubGlobal("fetch", fetchMock);
    const signal = new AbortController().signal;
    await expect(fetchSocietyMap("https://evil.example/m.json", signal)).rejects.toThrow();
    const plots = await fetchSocietyMap("/m/faisal-hills/0123456789abcdef.json", signal);
    expect(plots.map((p) => p.n)).toEqual(["1"]);
    vi.unstubAllGlobals();
  });
});
