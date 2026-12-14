/** Spec 0050: what the whole-society map needs from its index: block bounds and plot search. */
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";
import type { Picked } from "@/pages/plot/MapCanvas";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import { ANCHOR_COLOUR, getJsonOnce, KIND_COLOURS, metresBetween, type MapIndex } from "@/pages/plot/societyMap";
import { search, shardOf, parseQuery, type PlotRow } from "./plotSearch";

export interface Hit {
  c: string;
  n: string;
  b: string;
  s?: string;
  ll: [number, number];
}

/** "Block A", "Executive Block": the names the plan prints. */
export const blockName = (code: string, blocks: MapIndex["blocks"] = []) => {
  const b = blocks.find((x) => x.b === code)?.name ?? code; // the plan's own name: NORTH is Prime
  return b.length <= 2 ? `Block ${b}` : `${b.charAt(0)}${b.slice(1).toLowerCase()} Block`;
};

const lng = (x: number, z: number) => (x / 2 ** z) * 360 - 180;
const lat = (y: number, z: number) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;

/** The corners of the tiles that hold this block (every tile without a block). */
export function blockBounds(index: Pick<MapIndex, "zoom" | "tiles">, block = ""): [number, number][] {
  const tiles = index.tiles.filter((t) => !block || ((t as { b?: string[] }).b ?? []).includes(block));
  return tiles.flatMap((t) => [[lat(t.y, index.zoom), lng(t.x, index.zoom)], [lat(t.y + 1, index.zoom), lng(t.x + 1, index.zoom)]] as [number, number][]);
}

interface ShardRow { c: string; n: string | number; b?: string; s?: string; ll?: [number, number] }

/** Plots whose number matches the query, from the one search shard it needs; best match first. */
export async function searchPlots(index: Pick<MapIndex, "search">, query: string): Promise<Hit[]> {
  const { number } = parseQuery(query);
  const url = number && index.search?.[shardOf(number)];
  if (!url) return [];
  const { plots } = (await getJsonOnce(url)) as { plots: ShardRow[] };
  const rows: (PlotRow & { size?: string })[] = plots.filter((r) => r.ll).map((r) => ({
    c: r.c, n: String(r.n), b: r.b ?? "", s: "", f: [], ll: r.ll, size: r.s,
  }));
  return search(rows, query, "", 12).map((r) => ({ c: r.c, n: r.n, b: r.b, s: (r as { size?: string }).size, ll: r.ll! }));
}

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

/** The plot page's snapshot for a plot picked on the map, so its parts draw it unchanged. */
export function snapshotOf(index: MapIndex, mapUrl: string, p: Picked): PlotSnapshot | null {
  if (!p.code || !p.ll || !p.outline) return null;
  return {
    code: p.code, society: index.society.name, block: index.blocks.find((b) => b.b === p.block)?.name ?? p.block ?? "", street: null, plot_no: p.no ?? "", size: p.size ?? null, dim: null,
    features: [], distances_m: {}, centroid: p.ll, outline: p.outline, business: null, mark: "free", disclaimer: "", possession: null,
    directions: null, map_url: mapUrl, imagery: (index as { imagery?: PlotSnapshot["imagery"] }).imagery ?? { tile_url: "", attribution: "Esri", versions: [] },
  };
}

/** "MASJID" → "Masjid": the amenity names the share pictures print, for the map's key. */
export const kindName = (t: Translate, kind: string) => {
  const s = t(`plot.make.place.${kind}` as StringKey) ?? kind;
  return s ? s.charAt(0) + s.slice(1).toLowerCase() : kind;
};
export const sheetRow = "flex min-h-11 cursor-pointer items-center text-sm font-semibold text-neutral-800";

/** Spec 0050: the plot a shared link names (`?plot=FH-A-99-A`), found through the same search files. */
export async function findPlot(index: Pick<MapIndex, "search">, code: string): Promise<Hit | null> {
  const [, block = "", ...rest] = code.split("-");
  const hits = await searchPlots(index, `${block} ${rest.join("-")}`);
  return hits.find((h) => h.c === code) ?? null;
}

/** Spec 0052: the plot's own share link (`/plot/<code>/`, with its satellite preview for WhatsApp),
 * made on the first share; the map link when the API is unreachable. */
export async function plotShareLink(society: string, code: string, base: string): Promise<string> {
  const fallback = `${window.location.origin}/map/${society}?plot=${encodeURIComponent(code)}`;
  try {
    const res = await fetch(`${base.replace(/\/+$/, "")}/public/plots/${society}/${encodeURIComponent(code)}/share`, { method: "POST" });
    const url = res.ok ? ((await res.json()) as { url?: unknown }).url : null;
    return typeof url === "string" && url.startsWith("https://") ? url : fallback;
  } catch {
    return fallback;
  }
}

/** The phone's share sheet (WhatsApp and the rest), else WhatsApp on the web. */
export function shareTo(url: string, title: string) {
  if (navigator.share) return void navigator.share({ title, url }).catch(() => undefined);
  window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, "_blank", "noopener");
}
