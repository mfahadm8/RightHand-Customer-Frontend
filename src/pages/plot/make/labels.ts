/** Backend spec 0066: which names a share picture writes, like the master plan. Pure, so each rule is tested. */
export type Place = { kind: string; label: string; lat: number; lng: number; o?: [number, number][] };

/** Same-name labels closer than this are one label. */
export const MERGE_M = 60;

const metres = (a: Place, b: Place) => {
  const ky = 110_540, kx = Math.cos((a.lat * Math.PI) / 180) * 111_320;
  return Math.hypot((a.lng - b.lng) * kx, (a.lat - b.lat) * ky);
};
const near = (a: Place, b: Place) => a.label.trim().toLowerCase() === b.label.trim().toLowerCase() && metres(a, b) < MERGE_M;

/** One label per name within MERGE_M: same-name places close together are written once, at their middle
 * (as an area's name if any of them is an area). Areas are still each filled; only names merge. */
export function merged(places: Place[]): Place[] {
  const groups: Place[][] = [];
  for (const p of places) {
    const g = groups.find((g) => g.some((q) => near(q, p)));
    if (g) g.push(p);
    else groups.push([p]);
  }
  return groups.map((g) =>
    g.length === 1
      ? g[0]
      : { ...g[0], lat: g.reduce((t, q) => t + q.lat, 0) / g.length, lng: g.reduce((t, q) => t + q.lng, 0) / g.length, o: g.find((q) => q.o)?.o },
  );
}

/** A label is written only if its point is inside the picture; it is never moved in from outside. */
export const inFrame = ([x, y]: [number, number], W: number, H: number, margin = 0) => x >= margin && x <= W - margin && y >= margin && y <= H - margin;

/** Where a tag's words go so they stay whole in a picture W wide: after the dot, or before it near the right edge;
 * an area's name centred, kept inside. The point itself is in the frame, so only the words move. */
export function tagAt(x: number, textWidth: number, W: number, area: boolean): { x: number; align: "left" | "right" | "center" } {
  if (area) return { x: Math.min(Math.max(x, textWidth / 2 + 4), W - textWidth / 2 - 4), align: "center" };
  return x + 16 + textWidth <= W - 4 ? { x: x + 16, align: "left" } : { x: x - 16, align: "right" };
}
