/** Fahad, 2026-12-14: each block's name faint inside its boundary, like a watermark, placed in
 * the middle of the part of the block on screen and sized to it, so it reads at every zoom. */
import L from "leaflet";

type Pt = [number, number];

/** "BLOCK A" for "A", "EXECUTIVE BLOCK" for "EXECUTIVE": how dealers say it. */
export const blockMark = (b: string) => (b.length <= 2 ? `BLOCK ${b}` : `${b} BLOCK`).toUpperCase();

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

/** Adds the marks to the map and keeps them in place as it moves. */
export function addBlockMarks(map: L.Map, blocks: { b: string; hull: Pt[] }[]) {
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
    for (const k of marks) {
      const seen = clip(k.hull.map(([lng, lat]) => { const p = map.latLngToContainerPoint([lat, lng]); return [p.x, p.y] as Pt; }), [0, 0, x, y]);
      const { at, area } = seen.length >= 3 ? centroid(seen) : { at: [0, 0] as Pt, area: 0 };
      const xs = seen.map((p) => p[0]), size = Math.min(120, ((Math.max(...xs) - Math.min(...xs)) / k.text.length) * 1.1);
      if (area < 6000 || size < 14) { k.m.remove(); continue; } // too little shows to carry a name
      k.m.setLatLng(map.containerPointToLatLng(at)).addTo(map);
      const span = k.m.getElement()?.firstElementChild as HTMLElement | null;
      if (!span) continue;
      span.style.fontSize = `${Math.round(size)}px`;
      span.textContent = k.text;
    }
  };
  map.on("moveend", place);
  place();
}
