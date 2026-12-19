import { describe, expect, it } from "vitest";
import { inFrame, merged, tagAt, type Place } from "./labels";

const LAT = 33.7, LNG = 72.8, KX = Math.cos((LAT * Math.PI) / 180) * 111_320;
const at = (label: string, x: number, kind = "park"): Place => ({ kind, label, lat: LAT, lng: LNG + x / KX });

describe("share picture labels (backend spec 0066)", () => {
  it("writes two same-name labels 40 m apart once, at their middle", () => {
    const got = merged([at("Park", 0), at("Park", 40), at("Masjid", 10, "mosque")]);
    expect(got.map((p) => p.label)).toEqual(["Park", "Masjid"]);
    expect(got[0].lng).toBeCloseTo(LNG + 20 / KX, 9);
  });

  it("keeps same-name labels further apart than 60 m, and different names", () => {
    expect(merged([at("Park", 0), at("Park", 110)]).length).toBe(2);
    expect(merged([at("Mosque", 0, "mosque"), at("Masjid", 5, "mosque")]).length).toBe(2);
  });

  it("names a merged group as the area when one of them is traced", () => {
    const area: [number, number][] = [[LNG, LAT], [LNG + 0.0002, LAT], [LNG + 0.0002, LAT + 0.0002]];
    expect(merged([at("Park", 0), { ...at("Park", 30), o: area }])[0].o).toBe(area);
  });

  it("never writes a label whose point is outside the frame", () => {
    expect(inFrame([1081, 500], 1080, 1920)).toBe(false);
    expect(inFrame([-1, 500], 1080, 1920)).toBe(false);
    expect(inFrame([540, 960], 1080, 1920)).toBe(true);
    expect(inFrame([20, 960], 1080, 1920, 30)).toBe(false);
  });

  it("keeps a name near the edge whole: before the dot, or an area's name inside", () => {
    expect(tagAt(500, 200, 1080, false)).toEqual({ x: 516, align: "left" });
    expect(tagAt(1050, 200, 1080, false)).toEqual({ x: 1034, align: "right" });
    expect(tagAt(1050, 200, 1080, true)).toEqual({ x: 976, align: "center" });
    expect(tagAt(20, 200, 1080, true)).toEqual({ x: 104, align: "center" });
  });
});
