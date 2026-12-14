/** The tapped plot's nearby list, for the plot sheet only (it loads on a tap, not with the map). */
import { ANCHOR_COLOUR, KIND_COLOURS, metresBetween, type MapIndex } from "@/pages/plot/societyMap";

/** Spec 0051 (the backend's `anchors_near`, then spec 0050): the plot's block anchors, the society's, then the closest
 * amenity of each kind, each group nearest first, in metres, at most `max` rows. */
export function nearest(ll: [number, number], block: string, index: Pick<MapIndex, "anchors" | "landmarks">, max = 6) {
  const own = index.anchors.filter((a) => !a.block || a.block === block)
    .map((a) => ({ key: `a:${a.name}`, name: a.name, fill: ANCHOR_COLOUR, m: metresBetween(ll, [a.lat, a.lng]), all: a.block ? 0 : 1 }))
    .sort((a, b) => a.all - b.all || a.m - b.m);
  const rows = index.landmarks.map((m) => ({ ...m, m: metresBetween(ll, [m.lat, m.lng]) })).sort((a, b) => a.m - b.m);
  const kinds = rows.filter((r, i) => rows.findIndex((x) => x.kind === r.kind) === i)
    .map((r) => ({ key: `k:${r.kind}`, name: r.name, fill: KIND_COLOURS[r.kind] ?? "#262626", m: r.m, all: 1 }));
  const named = new Set(own.map((a) => a.name.toLowerCase())); // an anchor and a plan landmark of one name show once
  return [...own, ...kinds.filter((k) => !named.has(k.name.toLowerCase()))].slice(0, max);
}
