import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Beacon = typeof import("./beacon");
let urls: string[] = [];
/** A fresh module per test: it reads the page URL once, when it loads. */
async function load(search = ""): Promise<Beacon> {
  window.history.replaceState(null, "", `/p/FH-C-14/test-estate/${search}`);
  vi.resetModules();
  return import("./beacon");
}

beforeEach(() => {
  urls = [];
  vi.stubGlobal("Image", class { set src(url: string) { urls.push(url); } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("buyer page events (spec 0051)", () => {
  it("builds the contract URL with r and s from the page URL and an 8-character visit id", async () => {
    const b = await load("?r=Ab12Cd&s=wa&lang=ur-Latn");
    const stop = b.sendOpen({ p: "FH-C-14", d: "test-estate" });
    stop();
    b.send("loc", { ll: b.roundLL([33.71234, 72.74567]) });
    expect(urls[0]).toMatch(/^\/e\.gif\?k=loc&p=FH-C-14&d=test-estate&r=Ab12Cd&s=wa&v=[0-9A-Za-z]{8}&ll=33\.71%2C72\.75$/);
  });

  it("drops a bad code or channel and leaves out empty values (no d without a dealer)", async () => {
    const b = await load("?r=%3Cscript%3E&s=email");
    b.sendOpen({ p: "FH-C-14" })();
    expect(b.eventUrl("plot", { p2: "FH-A-9" })).toMatch(/^\/e\.gif\?k=plot&p=FH-C-14&v=[0-9A-Za-z]{8}&p2=FH-A-9$/);
    expect(b.visitFrom("?r=Ab12Cd.x9Yz&s=grp")).toMatchObject({ r: "Ab12Cd.x9Yz", s: "grp" });
    expect(b.visitFrom("?r=Ab12Cd.x9").r).toBe("");
  });

  it("accepts r only as 6 base62 chars plus up to 3 `.xxxx` levels", async () => {
    const b = await load();
    for (const ok of ["Ab12Cd", "Ab12Cd.x9Yz", "Ab12Cd.x9Yz.0000.zzzz"]) expect(b.visitFrom(`?r=${ok}`).r).toBe(ok);
    for (const bad of ["x9Yz", "Ab12C", "Ab12Cde", "Ab12Cd.x9Yz.0000.zzzz.AAAA", "Ab12Cd.", "Ab12Cd.x9Y!", "Ab12Cd..x9Yz"])
      expect(b.visitFrom(`?r=${encodeURIComponent(bad)}`).r).toBe("");
  });

  it("rounds a location to 2 decimals on the phone", async () => {
    const b = await load();
    expect(b.roundLL([33.71499, 72.995])).toBe("33.71,73.00");
    expect(b.roundLL([-33.8688, 151.2093])).toBe("-33.87,151.21");
  });

  it("sends open with model, time zone and language, then t at 15 s and 60 s of visible time", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("navigator", { ...navigator, language: "en-PK", userAgentData: { getHighEntropyValues: () => Promise.resolve({ model: "SM-A515F" }) } });
    const b = await load();
    const stop = b.sendOpen({ p: "FH-C-14", d: "test-estate" });
    await vi.advanceTimersByTimeAsync(60_000);
    stop();
    expect(urls[0]).toMatch(/k=open&.*&m=SM-A515F&tz=[^&]+&lg=en-PK$/);
    expect(urls.filter((u) => u.includes("k=t&")).map((u) => u.split("&t=")[1])).toEqual(["15", "60"]);
  });

  it("never throws when the image or the browser APIs fail", async () => {
    const b = await load();
    vi.stubGlobal("Image", class { constructor() { throw new Error("blocked"); } });
    expect(() => b.send("wa")).not.toThrow();
    vi.stubGlobal("Image", undefined);
    expect(() => b.send("dir")).not.toThrow();
    vi.stubGlobal("Intl", { DateTimeFormat: () => { throw new Error("no Intl"); } });
    vi.stubGlobal("navigator", { userAgentData: { getHighEntropyValues: () => Promise.reject(new Error("no")) } });
    expect(() => b.sendOpen({ p: "FH-C-14" })()).not.toThrow();
  });

  it("sends then and now once per visit, however often the buyer drags", async () => {
    const b = await load();
    b.sendOnce("then_now");
    b.sendOnce("then_now");
    expect(urls.filter((u) => u.includes("k=then_now"))).toHaveLength(1);
  });

  it("a reshare gets a child code under the page's code; no code without one; the same code at 3 levels", async () => {
    const b = await load("?r=Ab12Cd&s=wa");
    expect(b.childCode()).toMatch(/^Ab12Cd\.[0-9A-Za-z]{4}$/);
    expect(b.childCode("Ab12Cd.x9Yz.0000")).toMatch(/^Ab12Cd\.x9Yz\.0000\.[0-9A-Za-z]{4}$/);
    expect(b.childCode("Ab12Cd.x9Yz.0000.zzzz")).toBe("Ab12Cd.x9Yz.0000.zzzz");
    expect(b.childCode("")).toBe("");
    expect((await load()).childCode()).toBe("");
    const url = b.shareUrl("https://righthand.pk/p/FH-C-14/test-estate/?r=Ab12Cd&s=wa&lang=ur-Latn#make", "Ab12Cd.x9Yz");
    expect(url).toBe("https://righthand.pk/p/FH-C-14/test-estate/?r=Ab12Cd.x9Yz&lang=ur-Latn");
    expect(b.shareUrl("https://righthand.pk/p/FH-C-14/test-estate/?s=wa", "")).toBe("https://righthand.pk/p/FH-C-14/test-estate/");
  });
});
