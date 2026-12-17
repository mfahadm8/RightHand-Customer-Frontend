/** Spec 0050: what the whole-society map needs from its index: block bounds and plot search. */
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";
import type { Picked } from "@/pages/plot/MapCanvas";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import { getJsonOnce, type MapIndex } from "@/pages/plot/societyMap";
import type { PlotRow } from "./plotSearch";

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
  if (!/\d/.test(query)) return []; // no plot number typed yet: the search code need not load
  const { search, shardOf, parseQuery } = await import("./plotSearch");
  const { number } = parseQuery(query);
  const url = number && index.search?.[shardOf(number)];
  if (!url) return [];
  const { plots } = (await getJsonOnce(url)) as { plots: ShardRow[] };
  const rows: (PlotRow & { size?: string })[] = plots.filter((r) => r.ll).map((r) => ({
    c: r.c, n: String(r.n), b: r.b ?? "", s: "", f: [], ll: r.ll, size: r.s,
  }));
  return search(rows, query, "", 12).map((r) => ({ c: r.c, n: r.n, b: r.b, s: (r as { size?: string }).size, ll: r.ll! }));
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
  const key = `plot.make.place.${kind}`;
  const said = t(key as StringKey);
  const s = said && said !== key ? said : kind.replace(/_/g, " "); // a kind with no string: its own name
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : kind;
};
export const sheetRow = "flex min-h-11 cursor-pointer items-center text-sm font-semibold text-neutral-800";

/** Spec 0050: the plot a shared link names (`?plot=FH-A-99-A`), read from the same search shard
 * the search uses. Its number is known, so the search code (`plotSearch.ts`) need not load: a dealer
 * map's pins and a shared plot link cost no extra JavaScript (spec 0053 size budget). */
export async function findPlot(index: Pick<MapIndex, "search">, code: string): Promise<Hit | null> {
  const number = code.split("-").slice(2).join("").toLowerCase().replace(/[^a-z0-9]/g, "");
  const url = number && index.search?.[number.slice(0, 2)]; // the shard key, as `shardOf`
  if (!url) return null;
  const { plots } = (await getJsonOnce(url)) as { plots: ShardRow[] };
  const r = plots.find((p) => p.c === code && p.ll);
  return r?.ll ? { c: r.c, n: String(r.n), b: r.b ?? "", s: r.s, ll: r.ll } : null;
}
