import { afterEach, describe, expect, it, vi } from "vitest";
import { centreOf, decode, directionsTo, fetchIndex, fetchTile, indexUrl, isMapUrl, km, middle, tileOf, tilesInView, type MapIndex } from "./societyMap";

const square: [number, number][] = [[72.75, 33.71], [72.7502, 33.71], [72.7502, 33.7102], [72.75, 33.7102], [72.75, 33.71]];
const TILE = "/m/faisal-hills/0123456789abcdef.json";
const json = (data: unknown) => vi.fn().mockResolvedValue(new Response(JSON.stringify(data)));

describe("society map (spec 0030)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("puts the pin in the middle of a plot and builds a Google Maps directions link", () => {
    expect(middle(square)).toEqual([33.7101, 72.7501]);
    expect(directionsTo([33.7101, 72.7501])).toBe("https://www.google.com/maps/dir/?api=1&destination=33.7101,72.7501");
  });

  it("always reads the latest map.json, also for links shared before tiles", () => {
    expect(indexUrl(TILE)).toBe("/m/faisal-hills/map.json");
    expect(indexUrl("/m/faisal-hills/map.json")).toBe("/m/faisal-hills/map.json");
    for (const bad of ["https://evil.example/m.json", "/m/Faisal_Hills/0123456789abcdef.json", "", null]) expect(isMapUrl(bad)).toBe(false);
  });

  it("decodes micro-degree deltas", () => {
    expect(decode([72752778, 33723247, 30, -65, 153, 50])).toEqual([[72.752778, 33.723247], [72.752808, 33.723182], [72.752961, 33.723232]]);
  });

  it("numbers tiles like the backend and picks only the tiles on screen, centre first", () => {
    expect(tileOf(72.75, 33.72, 16)).toEqual([46011, 26240]);
    const index = { zoom: 16, tiles: [{ x: 46011, y: 26240, url: "a" }, { x: 46012, y: 26240, url: "b" }, { x: 46100, y: 26240, url: "far" }] } as MapIndex;
    const view = [72.7495, 33.7195, 72.7560, 33.7205];
    expect(tilesInView(index, view, [33.72, 72.7555]).map((t) => t.url)).toEqual(["b", "a"]);
  });

  it("decodes a traced amenity area's outline (backend spec 0066)", async () => {
    const park = { kind: "park", name: "Park", lat: 1, lng: 2, o: [1, 2, 3, 4, 5, 6] }, gate = { kind: "gate", name: "Gate", lat: 1, lng: 2 };
    vi.stubGlobal("fetch", json({ v: 3, zoom: 16, blocks: [], tiles: [], landmarks: [park, gate] }));
    const [area, point] = (await fetchIndex("/m/fh-landmarks/map.json")).landmarks;
    expect(area.o).toEqual([[0.000001, 0.000002], [0.000004, 0.000006], [0.000009, 0.000012]]);
    expect(point.o).toBeUndefined();
  });

  it("shows distances in km, never metres", () => {
    expect([km(0), km(140), km(160), km(1300)]).toEqual(["0.1 km", "0.1 km", "0.2 km", "1.3 km"]);
  });

  it("reads the index and a tile, dropping malformed entries", async () => {
    vi.stubGlobal("fetch", json({ v: 3, zoom: 16, blocks: [{ b: "C", count: 1, hull: [1, 2, 3, 4, 5, 6] }], outlines: [{ b: "C", o: [1, 2, 3, 4, 5, 6] }], tiles: [{ x: 1, y: 2, url: TILE }, { x: 1, y: 3, url: "https://evil.example/" }], landmarks: [], areas: [], pins: {} }));
    const index = await fetchIndex("/m/faisal-hills/map.json");
    expect(index.tiles.map((t) => t.url)).toEqual([TILE]);
    vi.stubGlobal("fetch", json({ v: 3, zoom: 16, blocks: [], tiles: [] }));
    expect((await fetchIndex("/m/b17/map.json")).outlines).toEqual([]);
    expect((await fetchIndex("/m/b17/map.json")).landmarks).toEqual([]); // an older index without amenities still draws
    expect(index.blocks[0].hull).toEqual([[0.000001, 0.000002], [0.000004, 0.000006], [0.000009, 0.000012]]);
    expect(index.outlines[0]).toEqual({ b: "C", hull: index.blocks[0].hull }); // official lines, decoded the same way
    vi.stubGlobal("fetch", json({ v: 3, plots: [{ c: "FH-C-1", n: "1", o: [1, 2, 3, 4, 5, 6] }, { c: "x" }] }));
    expect((await fetchTile(TILE)).map((p) => p.c)).toEqual(["FH-C-1"]);
    await expect(fetchTile("https://evil.example/m.json")).rejects.toThrow();
  });

  it("decodes an outline area's ring and keeps the other areas as they are (spec 0060)", async () => {
    const plain = { status: "yes", as_of: "2026-12-01", source: "Notice", stale: false };
    const village = { ...plain, status: "no", name: "Future planning", o: [1, 2, 3, 4, 5, 6] };
    vi.stubGlobal("fetch", json({ v: 3, zoom: 16, blocks: [], tiles: [], areas: [plain, village] }));
    const { areas } = await fetchIndex("/m/fh-areas/map.json");
    expect(areas[0]).toEqual(plain); // plots point at areas by index: none is dropped
    expect(areas[1]).toEqual({ ...village, o: [[0.000001, 0.000002], [0.000004, 0.000006], [0.000009, 0.000012]] });
  });
});

describe("centreOf (spec 0050, the whole society map)", () => {
  it("is the middle of the society's plot tiles", () => {
    const tile = (x: number, y: number) => ({ x, y, url: "/m/s/0000000000000000.json" });
    const index = { zoom: 16, tiles: [tile(46000, 26000), tile(46002, 26002)], landmarks: [] } as unknown as MapIndex;
    const [lat, lng] = centreOf(index)!;
    expect(lng).toBeCloseTo((46001.5 / 65536) * 360 - 180, 5);
    expect(lat).toBeGreaterThan(30);
    expect(lat).toBeLessThan(40);
  });
  it("falls back to the landmarks, then to null", () => {
    const index = { zoom: 16, tiles: [], landmarks: [{ kind: "x", name: "a", lat: 33.5, lng: 72.9 }] } as unknown as MapIndex;
    expect(centreOf(index)).toEqual([33.5, 72.9]);
    expect(centreOf({ ...index, landmarks: [] })).toBeNull();
  });
});
