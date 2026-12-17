import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/site", () => ({ ESRI_TILES: "https://esri/{z}/{y}/{x}", GOOGLE_TILES_KEY: "k" }));

const at: [number, number] = [33.69, 72.76];
const load = async () => (vi.resetModules(), import("./liveImagery"));

afterEach(() => (vi.unstubAllGlobals(), localStorage.clear()));

describe("liveImagery (decisions 2026-12-17)", () => {
  it("uses Google's tiles and names Google with the viewport's copyright", async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ session: "s1", expiry: String(Date.now() / 1000 + 86400) }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ copyright: "Imagery ©2026 Airbus" }) });
    vi.stubGlobal("fetch", fetch);
    const live = await (await load()).liveImagery(at);
    expect(live.url).toBe("https://tile.googleapis.com/v1/2dtiles/{z}/{x}/{y}?session=s1&key=k");
    expect(live.credit).toBe("Google Maps · Imagery ©2026 Airbus");
  });

  it("reuses a kept session instead of opening a new one", async () => {
    localStorage.setItem("rh-google-tiles", JSON.stringify({ session: "kept", expiry: String(Date.now() / 1000 + 86400) }));
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) });
    vi.stubGlobal("fetch", fetch);
    const live = await (await load()).liveImagery(at);
    expect(live.url).toContain("session=kept");
    expect(fetch).toHaveBeenCalledTimes(1); // the viewport call only
  });

  it("falls back to Esri when Google refuses (cap reached, key blocked)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 429 }));
    const { liveImagery, ESRI } = await load();
    expect(await liveImagery(at)).toEqual(ESRI);
  });
});

describe("map imagery is masked in recordings (decisions 2026-12-17)", () => {
  it("marks the Leaflet tile pane", async () => {
    const L = await import("leaflet");
    const box = document.createElement("div");
    const map = L.map(box).setView(at, 15);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 429 }));
    const ctrl = new AbortController();
    (await load()).addLiveLayer(L, map, at, {}, ctrl.signal);
    expect(map.getPane("tilePane")?.getAttribute("data-clarity-mask")).toBe("true");
    ctrl.abort();
    map.remove();
  });

  it("marks the then-and-now photo", async () => {
    const { render } = await import("@testing-library/react");
    const { SatView } = await import("./Satellite");
    const plot = { centroid: at, outline: [], imagery: { tile_url: "", attribution: "", versions: [] } };
    const { container } = render(<SatView plot={plot as never} release={null} zoom={17} w={100} h={100} />);
    expect(container.firstElementChild?.getAttribute("data-clarity-mask")).toBe("true");
  });
});
