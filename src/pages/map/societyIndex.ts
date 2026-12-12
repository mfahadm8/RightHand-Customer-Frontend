/** Spec 0050: what the whole-society map needs from its index: block bounds and plot search. */
import { getJsonOnce, type MapIndex } from "@/pages/plot/societyMap";
import { search, shardOf, parseQuery, type PlotRow } from "./plotSearch";

export interface Hit {
  c: string;
  n: string;
  b: string;
  s?: string;
  ll: [number, number];
}

/** "Block A", "Executive Block": the names the plan prints. */
export const blockName = (b: string) => (b.length <= 2 ? `Block ${b}` : `${b.charAt(0)}${b.slice(1).toLowerCase()} Block`);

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
