import { describe, expect, it } from "vitest";
import { translator } from "@/i18n/i18n";
import { kindName } from "./societyIndex";

describe("kindName", () => {
  const t = translator("en");
  it("uses the string for a known kind", () => expect(kindName(t, "mosque")).toBe("Masjid"));
  it("falls back to the kind's own name, never the string key", () => expect(kindName(t, "water_tank")).toBe("Water tank"));
});
