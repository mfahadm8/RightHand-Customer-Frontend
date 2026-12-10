import { describe, expect, it } from "vitest";
import { roadDistances } from "./roads";

// Two rows of plots 10 m deep with a 12 m street between them, 600 m long, near (33.7, 72.8).
const LAT = 33.7, LNG = 72.8, KX = Math.cos((LAT * Math.PI) / 180) * 111_320, KY = 110_540;
const at = (x: number, y: number): [number, number] => [LNG + x / KX, LAT + y / KY];
const box = (x0: number, y0: number, x1: number, y1: number) => [at(x0, y0), at(x1, y0), at(x1, y1), at(x0, y1), at(x0, y0)];
const row = (y0: number) => Array.from({ length: 40 }, (_, i) => box(-300 + i * 15, y0, -286 + i * 15, y0 + 10));
const plots = [...row(6), ...row(-16)];
const own = box(0, 6, 14, 16);
const place = (kind: string, x: number, y: number) => ({ kind, lat: LAT + y / KY, lng: LNG + x / KX });

describe("roadDistances", () => {
  it("walks along the street to an amenity", () => {
    const d = roadDistances(own, plots, [place("park", 250, 0)], [LAT + 11 / KY, LNG + 7 / KX]);
    expect(d.park).toBeGreaterThan(230);
    expect(d.park).toBeLessThan(270);
  });

  it("keeps the nearest of each kind", () => {
    const d = roadDistances(own, plots, [place("mosque", 250, 0), place("mosque", -100, 0)], [LAT + 11 / KY, LNG + 7 / KX]);
    expect(d.mosque).toBeLessThan(130);
  });

  it("leaves out an amenity with no street near it", () => {
    const d = roadDistances(own, plots, [place("school", 0, 700)], [LAT + 11 / KY, LNG + 7 / KX]);
    expect(d.school).toBeUndefined();
  });
});
