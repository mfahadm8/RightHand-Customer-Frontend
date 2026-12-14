import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchSocieties, findSocieties } from "./societies";

const json = (body: unknown) => vi.fn().mockResolvedValue({ ok: true, json: async () => body });

describe("societies (spec 0053)", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("reads the catalog, drops unsafe ids and decodes each edge", async () => {
    vi.stubGlobal("fetch", json({ v: 1, societies: [
      { id: "faisal-hills", name: "Faisal Hills", city: "Rawalpindi", live: true, centre: [33.71, 72.78], outline: [1, 2, 3, 4, 5, 6] },
      { id: "b-17", name: "B-17", live: false, centre: [33.69, 72.83] },
      { id: "../evil", name: "x", live: true },
    ] }));
    const list = await fetchSocieties();
    expect(list.map((s) => s.id)).toEqual(["faisal-hills", "b-17"]);
    expect(list[0].outline).toEqual([[0.000001, 0.000002], [0.000004, 0.000006], [0.000009, 0.000012]]);
    expect(list[1]).toMatchObject({ live: false, outline: [] });
  });
  it("finds societies by name or city, live ones first", () => {
    const list = [
      { id: "b", name: "Faisal Town", live: false, outline: [] },
      { id: "a", name: "Faisal Hills", city: "Rawalpindi", live: true, outline: [] },
    ];
    expect(findSocieties(list, "faisal").map((s) => s.id)).toEqual(["a", "b"]);
    expect(findSocieties(list, "rawal").map((s) => s.id)).toEqual(["a"]);
  });
});
