import fs from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { coreEn } from "./core.en";
import { coreUrLatn } from "./core.ur-Latn";
import { en as restEn } from "./strings.en";
import { urLatn as restUr } from "./strings.ur-Latn";
import { hasStrings, langFromParam, loadStrings, translator } from "./i18n";

const en = { ...coreEn, ...restEn };
const urLatn = { ...coreUrLatn, ...restUr };

const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(",");

describe("translations", () => {
  it("Roman Urdu has every English key, non-empty, with the same placeholders", () => {
    expect(Object.keys(urLatn).sort()).toEqual(Object.keys(en).sort());
    for (const key of Object.keys(en) as Array<keyof typeof en>) {
      expect(urLatn[key].trim()).not.toBe("");
      expect(placeholders(urLatn[key])).toBe(placeholders(en[key]));
    }
  });
  it("Roman Urdu loads on demand; English stands in until then", async () => {
    expect(hasStrings("ur-Latn")).toBe(false);
    expect(translator("ur-Latn")("listing.whatsapp")).toBe(en["listing.whatsapp"]);
    await loadStrings("ur-Latn");
    expect(hasStrings("ur-Latn")).toBe(true);
  });
  it("Roman Urdu strings are present for the key buyer messages", async () => {
    await loadStrings("ur-Latn");
    const t = translator("ur-Latn");
    expect(t("listing.priceOnRequest")).toBe("Qeemat poochne par");
    expect(t("listing.gone.title")).toBe("Bik chuka / ab dastiyab nahin");
    expect(t("listing.whatsapp")).toBe("WhatsApp par poochein");
    expect(t("listing.lastConfirmed", { date: "28 Nov 2026" })).toBe("Aakhri tasdeeq 28 Nov 2026");
  });
  it("reads ?lang= and falls back to English", () => {
    expect(langFromParam("ur-Latn")).toBe("ur-Latn");
    expect(langFromParam("roman")).toBe("ur-Latn");
    expect(langFromParam("fr")).toBe("en");
    expect(langFromParam(null)).toBe("en");
  });
  it("a map page's core strings hold every key it shows before a tap (spec 0054 budget)", () => {
    const files = ["map/SocietyMapPage.tsx", "map/MapHeader.tsx", "map/SocietyFinder.tsx", "map/dealer/DealerActions.tsx", "map/dealer/DealerShare.tsx",
      "map/dealer/dealerMap.ts", "plot/DealerBar.tsx", "listing/pkr.ts"];
    for (const f of files) for (const [, key] of fs.readFileSync(`src/pages/${f}`, "utf8").matchAll(/\bt\("([\w.]+)"/g)) expect(coreEn, f).toHaveProperty([key]);
    for (const kind of ["mosque", "park", "gate"]) expect(coreEn).toHaveProperty([`plot.make.place.${kind}`]); // the map key's names
  });
  it("a map page loads its core first; a tapped chunk waits for the rest", async () => {
    vi.resetModules();
    const i18n = await import("./i18n");
    await i18n.loadStrings("ur-Latn", true);
    const t = i18n.translator("ur-Latn");
    expect(i18n.hasStrings("ur-Latn")).toBe(true);
    expect(t("map.tap")).toBe(coreUrLatn["map.tap"]);
    expect(t("listing.whatsapp")).toBe("listing.whatsapp"); // not loaded yet
    expect(await i18n.withStrings(async () => "sheet")()).toBe("sheet");
    expect(t("listing.whatsapp")).toBe("WhatsApp par poochein");
  });
});
