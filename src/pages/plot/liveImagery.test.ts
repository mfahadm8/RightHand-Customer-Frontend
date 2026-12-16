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
