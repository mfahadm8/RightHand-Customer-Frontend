import { describe, expect, it } from "vitest";
import { translator } from "@/i18n/i18n";
import type { PlotSnapshot } from "../plotData";
import { SIZES } from "./draw";
import { brandText, captionLines, demandOf, isMaking, markOf } from "./scene";

const t = translator("en");
const base = {
  code: "FH-EXECUTIVE-1400", society: "Faisal Hills", block: "EXECUTIVE", plot_no: "1400", size: "10 marla", features: ["corner"],
  business: { name: "Ali Estate", phone: "+923001234567", phone_display: "0300 1234567", logo_url: null, whatsapp_url: "https://wa.me/1" },
} as unknown as PlotSnapshot;
const texts = (p: PlotSnapshot, demand: number | null, near = {}) => captionLines(p, near, demand, t, "en-PK", new Date("2026-12-10T12:00:00")).map((l) => l.text);

describe("share picture sizes", () => {
  it("keeps the caption above WhatsApp Status's reply bar (bottom 340 px)", () => {
    const [, h, bottom] = SIZES.status;
    expect(h - bottom).toBeGreaterThanOrEqual(340);
  });
});

describe("share picture text", () => {
  it("reads the demand only from #make&d=", () => {
    expect(demandOf("#make&d=12500000")).toBe(12500000);
    expect(demandOf("#make")).toBeNull();
    expect(demandOf("#make&d=abc")).toBeNull();
    expect(demandOf("#other&d=5")).toBeNull();
    expect(isMaking("#make")).toBe(true);
    expect(isMaking("#make&d=1")).toBe(true);
    expect(isMaking("#makeover")).toBe(false);
  });

  it("shows society, plot, distances by road, demand and the dealer", () => {
    const lines = texts(base, 12_500_000, { mosque: 240, school: 900 });
    expect(lines).toEqual([
      "Faisal Hills · Executive Block",
      "Plot 1400 · 10 marla, corner",
      "Masjid 0.2 km · School 0.9 km (by road)",
      "Demand PKR 1.25 crore · Dec 2026",
      "Ali Estate  0300 1234567",
    ]);
  });

  it("has no demand line without one, and no dealer or demand when free", () => {
    expect(texts(base, null).some((l) => l.startsWith("Demand"))).toBe(false);
    const free = { ...base, business: null, mark: "free" } as PlotSnapshot;
    expect(texts(free, 5_000_000)).toEqual(["Faisal Hills · Executive Block", "Plot 1400 · 10 marla, corner"]);
  });

  it("advertises RightHand except on a paid plan", () => {
    expect(brandText(markOf({ ...base, mark: "paid" }), t)).toBeNull();
    expect(brandText(markOf({ ...base, mark: "founding" }), t)).toBe("Founding dealer on");
    expect(brandText(markOf({ ...base }), t)).toBe("Founding dealer on"); // shared before marks
    expect(brandText(markOf({ ...base, business: null }), t)).toBe("Map by");
  });

  it("names a Free dealer from `picture` when the link has none (spec 0055)", () => {
    const free = { ...base, business: null, picture: { name: "Ali Estate", phone_display: "0300 1234567" }, mark: "founding" } as PlotSnapshot;
    expect(texts(free, null).at(-1)).toBe("Ali Estate  0300 1234567");
    expect(brandText(markOf(free), t)).toBe("Founding dealer on");
  });
});
