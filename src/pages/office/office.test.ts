import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import stock from "@/test/contract/backend-my-plots.json";
import { officeName } from "./host";
import { fetchOffice, fetchSite, forwardUrl, mergeStock } from "./office";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe("office host (spec 0057)", () => {
  it("reads <name>.<root> and nothing else", () => {
    expect(officeName("faisal-estate.righthand.pk", "righthand.pk")).toBe("faisal-estate");
    expect(officeName("Faisal-Estate.RightHand.pk", "righthand.pk")).toBe("faisal-estate");
    for (const h of ["map.righthand.pk", "link.righthand.pk", "www.righthand.pk", "righthand.pk", "a.b.righthand.pk", "ab.righthand.pk",
      "-bad.righthand.pk", "a--b.righthand.pk", "0300-1234567.righthand.pk", "a1b2c3d4e5f6g7.righthand.pk", "x.righthand.pk.evil.com", "faisal-estate.example.com"]) expect(officeName(h, "righthand.pk")).toBe("");
    expect(officeName("dha-123456.righthand.pk", "righthand.pk")).toBe("dha-123456");
    expect(officeName("faisal-estate.righthand.pk", "")).toBe(""); // no VITE_SUBDOMAIN_ROOT: inert
  });
});

describe("office files", () => {
  const fetchMock = vi.fn();
  beforeEach(() => vi.stubGlobal("fetch", fetchMock));
  afterEach(() => (vi.unstubAllGlobals(), fetchMock.mockReset()));

  it("forwards to the office's host with the same path", async () => {
    expect(forwardUrl("office", "/faisal-hills?s=wa", "righthand.pk")).toBe("https://office.righthand.pk/faisal-hills?s=wa");
    fetchMock.mockResolvedValue(json({ name: "ali", forward: "office", dealers: [] }));
    const go = vi.fn();
    void fetchSite("ali", undefined, go);
    await vi.waitFor(() => expect(go).toHaveBeenCalledWith(expect.stringMatching(/^https:\/\/office\.[^/]*\/$/)));
    expect(String(fetchMock.mock.calls[0][0])).toBe("/s/ali/site.json");
  });

  it("ignores a malformed forward and keeps the page", async () => {
    fetchMock.mockResolvedValue(json({ title: "Ali", forward: "evil.com/x", dealers: ["a"] }));
    const go = vi.fn();
    expect(await fetchSite("ali", undefined, go)).toEqual({ title: "Ali", dealers: ["a"] });
    expect(go).not.toHaveBeenCalled();
  });

  it("merges the dealers' stock, each card with its own dealer; a missing file is left out", async () => {
    const other = { ...stock, business: { ...stock.business, name: "Noor Homes", whatsapp_url: "https://wa.me/920000000001" }, society: "Gulberg",
      plots: [{ ...stock.plots[0], code: "N1", wa: "https://wa.me/920000000001?text=N1" }] };
    fetchMock.mockImplementation((url: string) => Promise.resolve(url === "/s/office/site.json" ? json({ title: "Test Office", dealers: ["test-estate", "noor", "gone"] })
      : url === "/d/test-estate/stock.json" ? json(stock) : url === "/d/noor/stock.json" ? json(other) : json({}, 404)));
    const merged = mergeStock(await fetchOffice("office", new AbortController().signal));
    expect(merged.title).toBe("Test Office");
    expect(merged.handles).toEqual(["test-estate", "noor"]);
    expect(merged.society).toBe("Faisal Hills, Gulberg");
    expect(merged.plots.map((p) => [p.code, p.d, p.by, p.wa.slice(0, 26)])).toEqual([
      ["L12", "test-estate", "Test Estate", "https://wa.me/920000000000"],
      ["L7", "test-estate", "Test Estate", "https://wa.me/920000000000"],
      ["N1", "noor", "Noor Homes", "https://wa.me/920000000001"],
    ]);
  });

  it("drops a dealer whose stock file takes over 8 s", async () => {
    vi.useFakeTimers();
    fetchMock.mockImplementation((url: string) => url === "/s/o/site.json" ? Promise.resolve(json({ title: "T", dealers: ["test-estate", "slow"] }))
      : url === "/d/test-estate/stock.json" ? Promise.resolve(json(stock)) : new Promise(() => {}));
    const got = fetchOffice("o", new AbortController().signal);
    await vi.advanceTimersByTimeAsync(8000);
    expect((await got).dealers.map((d) => d.handle)).toEqual(["test-estate"]);
    vi.useRealTimers();
  });

  it("is not active when the site file or every stock file is missing", async () => {
    fetchMock.mockResolvedValue(json({}, 404));
    await expect(fetchOffice("office", new AbortController().signal)).rejects.toThrow("not_found");
    fetchMock.mockImplementation((url: string) => Promise.resolve(url.startsWith("/s/") ? json({ title: "T", dealers: ["a"] }) : json({}, 403)));
    await expect(fetchOffice("office", new AbortController().signal)).rejects.toThrow("not_found");
  });
});
