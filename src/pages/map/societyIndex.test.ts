import { afterEach, describe, expect, it, vi } from "vitest";
import shard from "@/test/fx/search-99.json";
import { nearest } from "./nearest";
import { blockBounds, blockName, findPlot, searchPlots } from "./societyIndex";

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
    expect(blockName("NORTH", [{ b: "NORTH", count: 1, hull: [], name: "Prime" }])).toBe("Prime Block"); // the plan's name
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
    expect(await findPlot(index, "FH-A-77")).toBeNull(); // no shard for 77: nothing fetched
    // The same hit the search gives, without loading the search code.
    const viaSearch = (await searchPlots(index, "A 99-A")).find((h) => h.c === "FH-A-99-A");
    expect(await findPlot(index, "FH-A-99-A")).toEqual(viaSearch);
  });
});

describe("nearest", () => {
  const at = (kind: string, name: string, lat: number) => ({ kind, name, lat, lng: 72.8 });
  it("keeps the closest amenity of each kind, nearest first", () => {
    const landmarks = [at("mosque", "Far mosque", 33.71), at("park", "Park", 33.702), at("mosque", "Near mosque", 33.701), at("gate", "Gate", 33.72)];
    const rows = nearest([33.7, 72.8], "C", { anchors: [], landmarks }, 2);
    expect(rows.map((r) => r.name)).toEqual(["Near mosque", "Park"]);
    expect(rows[0].m).toBeGreaterThan(100);
  });
  it("spec 0051: lists the block's anchors, then the society's, then amenities, at most six", () => {
    const anchor = (name: string, block: string | null, lat: number) => ({ name, block, lat, lng: 72.8 });
    const anchors = [anchor("Main gate", null, 33.701), anchor("Arch", "A", 33.71), anchor("Faisal Jewel", "EXECUTIVE", 33.7)];
    const landmarks = [1, 2, 3, 4, 5].map((n) => at(`k${n}`, `Place ${n}`, 33.7 + n / 1000));
    expect(nearest([33.7, 72.8], "A", { anchors, landmarks }).map((r) => r.name)).toEqual(["Arch", "Main gate", "Place 1", "Place 2", "Place 3", "Place 4"]);
  });
});

describe("plotShareLink", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("asks the API for the plot's own link and falls back to the map link", async () => {
    const { plotShareLink } = await import("./plotShare");
    const page = '<meta property="og:image" content="https://link.righthand.pk/plot/FH-A-1/a.jpg">';
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ url: "https://link.righthand.pk/plot/FH-A-1/" }), text: async () => page, blob: async () => new Blob() });
    vi.stubGlobal("fetch", fetch);
    expect(await plotShareLink("faisal-hills", "FH-A-1", "https://api.example/")).toBe("https://link.righthand.pk/plot/FH-A-1/");
    expect(fetch).toHaveBeenCalledWith("https://api.example/public/plots/faisal-hills/FH-A-1/share", { method: "POST" });
    // the page and its picture are opened from this device first, so WhatsApp's first fetch is fast
    expect(fetch).toHaveBeenCalledWith("https://link.righthand.pk/plot/FH-A-1/");
    expect(fetch).toHaveBeenCalledWith("https://link.righthand.pk/plot/FH-A-1/a.jpg", { mode: "no-cors" });
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(await plotShareLink("faisal-hills", "FH-A-1", "")).toBe(`${window.location.origin}/faisal-hills?plot=FH-A-1`);
  });
});
