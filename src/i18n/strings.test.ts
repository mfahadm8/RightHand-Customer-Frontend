import { describe, expect, it } from "vitest";
import { en } from "./strings.en";
import { urLatn } from "./strings.ur-Latn";
import { hasStrings, langFromParam, loadStrings, translator } from "./i18n";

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
});
