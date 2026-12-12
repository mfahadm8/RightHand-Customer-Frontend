import { afterEach, describe, expect, it, vi } from "vitest";
import shard from "@/test/fx/search-99.json";
import { blockBounds, blockName, findPlot, nearest, searchPlots } from "./societyIndex";

const index = {
  zoom: 16,
  tiles: [
    { x: 46020, y: 26243, b: ["A", "EXECUTIVE"], url: "/m/faisal-hills/190a552980535f65.json" },
    { x: 46021, y: 26244, b: ["C"], url: "/m/faisal-hills/e9140b9514ce3e89.json" },
  ],
  search: { "99": "/m/faisal-hills/936b82b2047d0659.json" },
};

afterEach(() => vi.unstubAllGlobals());

describe("whole society map (spec 0050)", () => {
  it("names blocks the way the plan prints them", () => {
    expect([blockName("A"), blockName("EXECUTIVE")]).toEqual(["Block A", "Executive Block"]);
  });
  it("bounds a block by its tiles, all blocks by every tile", () => {
    expect(blockBounds(index, "C")).toHaveLength(2);
    expect(blockBounds(index)).toHaveLength(4);
    const [[lat, lng]] = blockBounds(index, "C");
    expect(lat).toBeGreaterThan(33);
    expect(lng).toBeGreaterThan(72);
  });
  it("finds 99-A first for '99 a' from the one shard it needs", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify(shard)));
    vi.stubGlobal("fetch", fetchMock);
    const hits = await searchPlots(index, "99 a");
    expect(hits[0].n.toUpperCase().replace(/[^0-9A-Z]/g, "")).toBe("99A");
    expect(hits[0].ll).toHaveLength(2);
    expect(await searchPlots(index, "zz")).toEqual([]);
  });

  it("finds the plot a shared link names, by its code", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => shard })));
    expect((await findPlot(index, "FH-A-99-A"))?.c).toBe("FH-A-99-A");
    expect(await findPlot(index, "FH-A-99-ZZ")).toBeNull();
  });
});

describe("nearest", () => {
  it("keeps the closest amenity of each kind, nearest first", () => {
    const at = (kind: string, name: string, lat: number) => ({ kind, name, lat, lng: 72.8 });
    const rows = nearest([33.7, 72.8], [at("mosque", "Far mosque", 33.71), at("park", "Park", 33.702), at("mosque", "Near mosque", 33.701), at("gate", "Gate", 33.72)], 2);
    expect(rows.map((r) => r.name)).toEqual(["Near mosque", "Park"]);
    expect(rows[0].m).toBeGreaterThan(100);
  });
});
