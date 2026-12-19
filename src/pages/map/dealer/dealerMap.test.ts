import { afterEach, describe, expect, it, vi } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { translator } from "@/i18n/i18n";
import { fetchMyPlots, type MyPlot } from "@/pages/dealer/myPlots";
import shard from "@/test/fx/search-99.json";
import { findPlot, type Hit } from "../societyIndex";
import { blockKey, layout, priceText, shownDemand, waLink } from "./dealerMap";
import { plotQrUrl, qrMatrix, qrUrl } from "./qr";

const t = translator("en");
const NOW = new Date("2026-12-14T10:00:00").getTime();
const square = (lng: number, lat: number, d = 0.01): [number, number][] => [[lng, lat], [lng + d, lat], [lng + d, lat + d], [lng, lat + d]];
const outlines = [
  { b: "A", hull: square(72.79, 33.70) },
  { b: "C", hull: square(72.76, 33.69) },
  { b: "Executive", hull: square(72.80, 33.70) },
  { b: "Hill View Estate", hull: square(72.74, 33.72) },
];
const card = (over: Partial<MyPlot>): MyPlot => ({
  code: "L1", block: "C Block", size: "10 marla", deal: "sale", features: [], confirmed: "2026-12-10",
  wa: "https://wa.me/920000000000?text=L1", society: "faisal-hills", ...over,
});
const hit = (c: string, b: string, ll: [number, number]): Hit => ({ c, n: c.split("-").slice(2).join("-"), b, ll });

afterEach(() => vi.unstubAllGlobals());

describe("dealer society map (spec 0053)", () => {
  it("puts one stamp per official block at its centre, with +N for the block's cards without a plot", () => {
    const cards = [
      card({ code: "L1", plot: "FH-C-14" }),
      card({ code: "L2" }),
      card({ code: "L3", block: "Block C" }),
      card({ code: "L4", block: "Executive Block" }),
      card({ code: "L5", block: "Nowhere Block" }),
      card({ code: "L6", society: "other-town" }), // another society: not on this map
    ];
    const hits = new Map([["FH-C-14", hit("FH-C-14", "C", [33.695, 72.765])]]);
    const { stamps, pins, more } = layout(outlines, cards, hits, "faisal-hills");
    expect(stamps.map((s) => s.b)).toEqual(["A", "C", "Executive", "Hill View Estate"]);
    const c = stamps[1];
    expect(c.ll[0]).toBeCloseTo(33.695, 6);
    expect(c.ll[1]).toBeCloseTo(72.765, 6);
    expect(c.extra).toBe(2); // L2 and L3; L1 has its own pin
    expect(c.cards.map((x) => x.code)).toEqual(["L1", "L2", "L3"]);
    expect(stamps[2].extra).toBe(1);
    expect(stamps[0].extra).toBe(0);
    expect(pins).toHaveLength(1);
    expect(more.map((x) => x.code)).toEqual(["L5"]); // the "+N more" chip
  });

  it("places a pin on the plot the search files find, as `?plot=` does; a miss counts on its block", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => shard })));
    const index = { search: { "99": "/m/faisal-hills/936b82b2047d0659.json" } };
    const found = await findPlot(index, "FH-A-99-A");
    expect(found).not.toBeNull();
    const cards = [card({ code: "L1", block: "A Block", plot: "FH-A-99-A" }), card({ code: "L2", block: "A Block", plot: "FH-A-99-ZZ" })];
    const { pins, stamps } = layout(outlines, cards, new Map([["FH-A-99-A", found!]]), "faisal-hills");
    expect(pins.map((p) => [p.card.code, p.ll, `${p.b}-${p.n}`])).toEqual([["L1", found!.ll, `A-${found!.n}`]]);
    expect(stamps[0].extra).toBe(1);
  });

  it("matches block names however they are written", () => {
    expect(["C Block", "Block C", "C", "c-block"].map(blockKey)).toEqual(["c", "c", "c", "c"]);
    expect(blockKey("EXECUTIVE")).toBe(blockKey("Executive Block"));
    expect(blockKey("Hill View Estate")).toBe("hill view estate");
  });

  it("shows demand in lakh or crore while fresh, else 'call for price'", () => {
    expect(priceText(card({ demand: 12_500_000 }), t, "en-PK", NOW)).toBe("10 marla · 1.25 crore");
    expect(priceText(card({ demand: 4_500_000 }), t, "en-PK", NOW)).toBe("10 marla · 45 lakh");
    expect(priceText(card({}), t, "en-PK", NOW)).toBe("10 marla · call for price"); // outside the price window: no demand sent
    const stale = card({ demand: 12_500_000, confirmed: "2026-10-01" }); // not confirmed in 30 days
    expect(shownDemand(stale, NOW)).toBeNull();
    expect(priceText(stale, t, "en-PK", NOW)).toBe("10 marla · call for price");
  });

  it("hides the demand once its price window ends (`demand_until`), even on a page written before", () => {
    const until = new Date(NOW + 3_600_000).toISOString();
    expect(shownDemand(card({ demand: 12_500_000, demand_until: until }), NOW)).toBe(12_500_000);
    expect(shownDemand(card({ demand: 12_500_000, demand_until: until }), NOW + 3_600_000)).toBeNull();
    expect(priceText(card({ demand: 12_500_000, demand_until: "2026-12-12T09:00:00Z" }), t, "en-PK", NOW)).toBe("10 marla · call for price");
    // An open-ended window (no `demand_until`) still goes after 30 days unconfirmed.
    expect(shownDemand(card({ demand: 12_500_000 }), NOW)).toBe(12_500_000);
    expect(shownDemand(card({ demand: 12_500_000, confirmed: "2026-10-01" }), NOW)).toBeNull();
  });

  it("keeps `demand_until` only when it is a date", async () => {
    const plots = [card({ code: "L1", demand: 1, demand_until: "2026-12-12T09:00:00Z" }), card({ code: "L2", demand: 1, demand_until: "soon" })];
    plots[1].wa = "https://wa.me/920000000000?text=L2";
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ business: {}, society: "", updated: "", plots }) })));
    const got = await fetchMyPlots("abc123", new AbortController().signal);
    expect(got.plots.map((p) => p.demand_until)).toEqual(["2026-12-12T09:00:00Z", undefined]);
  });

  it("sends the stamp's WhatsApp to the business number with the place named", () => {
    const business = { name: "Test Estate", phone: "+920000000000", phone_display: "0300 0000000", logo_url: null, whatsapp_url: "https://wa.me/920000000000" };
    expect(waLink(business, t("dmap.waText", { place: "Block C" }))).toBe("https://wa.me/920000000000?text=Hi%2C%20I'm%20interested%20in%20plots%20in%20Block%20C");
    expect(waLink({ ...business, whatsapp_url: "https://evil.example/920" }, "x")).toBeNull();
  });

  it("links the QR to this dealer map on map.righthand.pk with s=qr, keeping a valid r and nothing else", () => {
    expect(qrUrl("https://map.righthand.pk/faisal-hills/abc123def456?lang=ur-Latn#picture"))
      .toBe("https://map.righthand.pk/faisal-hills/abc123def456?s=qr");
    expect(qrUrl("https://localhost:4173/faisal-hills/abc123def456/?r=Ab12Cd.x9Yz&s=wa"))
      .toBe("https://map.righthand.pk/faisal-hills/abc123def456?s=qr&r=Ab12Cd.x9Yz");
    expect(qrUrl("https://map.righthand.pk/faisal-hills/abc123def456?r=%3Cbad%3E")).toBe("https://map.righthand.pk/faisal-hills/abc123def456?s=qr");
    expect(qrUrl("http://127.0.0.1/faisal-hills/abc123def456", "https://map.test")).toBe("https://map.test/faisal-hills/abc123def456?s=qr");
  });

  it("links a plot picture's QR to this plot's page with s=qr, keeping a valid r and the trailing slash (spec 0036)", () => {
    expect(plotQrUrl("https://link.righthand.pk/p/FH-C-14/test-estate-abc123/?r=Ab12Cd&s=fb&lang=ur-Latn#make&d=12500000"))
      .toBe("https://link.righthand.pk/p/FH-C-14/test-estate-abc123/?s=qr&r=Ab12Cd");
    expect(plotQrUrl("https://link.righthand.pk/p/FH-C-14/test-estate-abc123/?r=%3Cbad%3E")).toBe("https://link.righthand.pk/p/FH-C-14/test-estate-abc123/?s=qr");
    // On the society map page the QR opens that page on the plot.
    expect(plotQrUrl("https://map.righthand.pk/faisal-hills?plot=FH-C-1#make", "FH-C-14")).toBe("https://map.righthand.pk/faisal-hills?plot=FH-C-14&s=qr");
  });

  it("draws the QR from the library, loaded on demand", async () => {
    const m = await qrMatrix("https://map.righthand.pk/faisal-hills/abc123def456?s=qr");
    expect(m.length).toBeGreaterThanOrEqual(21);
    expect(m.every((row) => row.length === m.length)).toBe(true);
    expect(m[0].slice(0, 7)).toEqual([true, true, true, true, true, true, true]); // finder pattern
  });
});

describe("QR library stays out of the first chunk (spec 0053 AC 4)", () => {
  const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) && !/\.test\./.test(f) ? [p] : [];
  });
  const src = files(join(__dirname, "../../.."));
  it("is imported only by qr.ts, and only with a dynamic import()", () => {
    const users = src.filter((f) => readFileSync(f, "utf8").includes("qrcode-generator"));
    expect(users.map((f) => f.slice(f.indexOf("src/")))).toEqual(["src/pages/map/dealer/qr.ts"]);
    const code = readFileSync(users[0], "utf8");
    expect(code).toMatch(/await import\("qrcode-generator"\)/);
    expect(code).not.toMatch(/^import .*qrcode-generator/m);
  });
  it("qr.ts is reached only through the lazily loaded picture screens (map and plot pictures, spec 0036)", () => {
    const importers = src.filter((f) => /from "\.\/qr"|\/dealer\/qr"/.test(readFileSync(f, "utf8")));
    expect(importers.map((f) => f.slice(f.indexOf("src/"))).sort()).toEqual(
      ["src/pages/map/dealer/DealerPicture.tsx", "src/pages/map/dealer/drawSociety.ts", "src/pages/plot/make/draw.ts", "src/pages/plot/make/pictures.ts"]);
    // draw.ts is only a type import outside the picture screens, which every page loads lazily.
    for (const f of src.filter((f) => /from "(\.\/|@\/pages\/plot\/make\/)draw"/.test(readFileSync(f, "utf8"))))
      expect(f.slice(f.indexOf("src/"))).toMatch(/drawSociety\.ts$|pictures\.ts$|scene\.ts$/);
    expect(readFileSync(join(__dirname, "../../plot/make/scene.ts"), "utf8")).toMatch(/import type \{ Line \} from "\.\/draw"/);
    for (const f of src.filter((f) => readFileSync(f, "utf8").includes("make/MakeImages\")")))
      expect(readFileSync(f, "utf8")).toMatch(/lazy\((withStrings\()?\(\) => import\("(\.\/|@\/pages\/plot\/)make\/MakeImages"\)/);
    // Spec 0064: pictures.ts is reached only through MakeImages and the map's Share pop-up, both lazy.
    for (const f of src.filter((f) => /make\/pictures"|from "\.\/pictures"/.test(readFileSync(f, "utf8"))))
      expect(f.slice(f.indexOf("src/"))).toMatch(/MakeImages\.tsx$|ShareModal\.tsx$/);
    expect(readFileSync(join(__dirname, "../SocietyMapPage.tsx"), "utf8")).toMatch(/lazy\(withStrings\(\(\) => import\("\.\/ShareModal"\)\)\)/);
    const pictureUsers = src.filter((f) => readFileSync(f, "utf8").includes("DealerPicture\""));
    expect(pictureUsers.map((f) => f.slice(f.indexOf("src/")))).toEqual(["src/pages/map/dealer/kit.ts"]);
    expect(readFileSync(pictureUsers[0], "utf8")).toMatch(/lazy\(withStrings\(\(\) => import\("\.\/DealerPicture"\)\)\)/);
  });
});
