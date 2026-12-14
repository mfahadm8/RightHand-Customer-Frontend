/** Fahad, 2026-12-14: each block's name faint inside its boundary, like a watermark, placed in
 * the middle of the part of the block on screen and sized to it, so it reads at every zoom. */
import L from "leaflet";

type Pt = [number, number];

/** "BLOCK A" for "A", "EXECUTIVE BLOCK" for "EXECUTIVE", a full name ("Hill View Estate") as is: how dealers say it. */
export const blockMark = (b: string) => (b.length <= 2 ? `BLOCK ${b}` : b.includes(" ") ? b : `${b} BLOCK`).toUpperCase();

/** The part of a convex polygon inside a box (Sutherland-Hodgman). */
export function clip(poly: Pt[], [x0, y0, x1, y1]: [number, number, number, number]): Pt[] {
  for (const [axis, limit, d] of [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]] as const) {
    const out: Pt[] = [];
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length];
      const ina = (a[axis] - limit) * d >= 0, inb = (b[axis] - limit) * d >= 0;
      if (ina) out.push(a);
      if (ina !== inb) {
        const t = (limit - a[axis]) / (b[axis] - a[axis]);
        out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
      }
    });
    poly = out;
  }
  return poly;
}

/** Area centroid and area of a simple polygon. */
export function centroid(poly: Pt[]): { at: Pt; area: number } {
  let a = 0, cx = 0, cy = 0;
  poly.forEach(([x0, y0], i) => {
    const [x1, y1] = poly[(i + 1) % poly.length], c = x0 * y1 - x1 * y0;
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c;
  });
  return Math.abs(a) < 1e-9 ? { at: poly[0] ?? [0, 0], area: 0 } : { at: [cx / (3 * a), cy / (3 * a)], area: Math.abs(a) / 2 };
}

const MIN_PX = 13, MAX_PX = 30; // a watermark, never a headline
type Box = [number, number, number, number];
/** The screen box a name takes, with a margin so two names never touch. */
export const boxOf = ([cx, cy]: Pt, size: number, text: string): Box => {
  const w = size * 0.68 * text.length + 24, h = size + 16;
  return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
};
export const overlaps = (a: Box, b: Box) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

/** Adds the marks to the map and keeps them in place as it moves. */
/** `pin` is the picked plot's label, which a name never covers. Returns a redraw for when it moves. */
export function addBlockMarks(map: L.Map, blocks: { b: string; hull: Pt[] }[], pin: () => L.LatLng | null) {
  const pane = map.createPane("blockMarks"); // above the plots, below labels and pins, never tappable
  pane.style.zIndex = "450";
  pane.style.pointerEvents = "none";
  const marks = blocks.filter((b) => b.hull.length >= 3).map((b) => ({
    hull: b.hull,
    text: blockMark(b.b),
    m: L.marker([0, 0], { pane: "blockMarks", interactive: false, keyboard: false, icon: L.divIcon({ className: "block-mark", iconSize: [0, 0], html: "<span></span>" }) }),
  }));
  const place = () => {
    const { x, y } = map.getSize();
    const at = pin(), p = at && map.latLngToContainerPoint(at);
    const keep: Box | null = p ? [p.x - 80, p.y - 56, p.x + 80, p.y + 24] : null;
    // Where a name may go: the middle of the block on screen, else of its part above or below the pin.
    const spots = (seen: Pt[]) => [[0, 0, x, y], ...(keep ? [[0, 0, x, keep[1]], [0, keep[3], x, y]] : [])]
      .map((r) => clip(seen, r as Box)).filter((part) => part.length >= 3).map(centroid).sort((a, b) => b.area - a.area);
    const found = marks.map((k) => {
      const seen = clip(k.hull.map(([lng, lat]) => { const q = map.latLngToContainerPoint([lat, lng]); return [q.x, q.y] as Pt; }), [0, 0, x, y]);
      const xs = seen.map((q) => q[0]);
      const size = Math.min(MAX_PX, ((Math.max(...xs) - Math.min(...xs)) / k.text.length) * 0.9);
      return { k, size, area: seen.length >= 3 ? centroid(seen).area : 0, spots: seen.length >= 3 ? spots(seen) : [] };
    }).sort((a, b) => b.area - a.area); // the block with most on screen gets its name first
    const placed: Box[] = keep ? [keep] : [];
    for (const { k, size, spots: options } of found) {
      // Too little of the block shows, or every spot would touch another name or the pin: no name (Fahad, 2026-12-14).
      const spot = size < MIN_PX ? undefined : options.find((o) => o.area >= 6000 && !placed.some((q) => overlaps(q, boxOf(o.at, size, k.text))));
      if (!spot) { k.m.remove(); continue; }
      placed.push(boxOf(spot.at, size, k.text));
      k.m.setLatLng(map.containerPointToLatLng(spot.at)).addTo(map);
      const span = k.m.getElement()?.firstElementChild as HTMLElement | null;
      if (!span) continue;
      span.style.fontSize = `${Math.round(size)}px`;
      span.textContent = k.text;
    }
  };
  map.on("moveend", place);
  place();
  return place;
}
