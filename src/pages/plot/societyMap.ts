/** The public society map (backend spec 0030): one small index (`/m/<society>/map.json`) with
 * block outlines, amenities and a list of plot tiles, then only the tiles on screen. */
export interface MapPlot {
  /** Plot code and number (null when the plan shows no readable number). */
  c: string;
  n?: string;
  /** Size, street, flags (bit 0 corner, 1 park facing, 2 boulevard, 3 number inferred), plan colour. */
  s?: string;
  st?: string;
  f?: number;
  fill?: string;
  /** Neighbouring plot codes, and the index of its possession area in `MapIndex.areas`. */
  nb?: string[];
  a?: number;
  /** Outline as [lng, lat] pairs (decoded from micro-degree deltas). */
  o: [number, number][];
}

export interface MapTile {
  x: number;
  y: number;
  url: string;
}

export interface MapIndex {
  society: { id: string; name: string; prefix: string | null };
  zoom: number;
  /** `name`: the plan's own name when our plot codes use another ("NORTH" is Prime). */
  blocks: { b: string; count: number; hull: [number, number][]; name?: string }[];
  /** Official block boundaries traced from the master plan, the only block lines drawn (2026-12-14). */
  outlines: { b: string; hull: [number, number][] }[];
  tiles: MapTile[];
  /** Backend spec 0066: a traced amenity area also has its outline `o` ([lng, lat]); share pictures fill it. */
  landmarks: { kind: string; name: string; lat: number; lng: number; o?: [number, number][] }[];
  /** Spec 0051: places admins anchored (main gate, a mall); `block` null is the whole society. */
  anchors: { name: string; block: string | null; lat: number; lng: number }[];
  /** Spec 0060: an area drawn as an outline also has its name and ring `o` ([lng, lat]). */
  areas: { status: "yes" | "no" | "partial" | "unknown"; as_of: string; source: string; stale: boolean; name?: string; o?: [number, number][] }[];
  pins: Record<string, [number, number]>;
  /** Backend spec 0062: the society's streets file (`streets.ts`), null before streets are traced. */
  streets?: string | null;
  /** Spec 0037: plot-number search shards, first two characters of the number -> file. */
  search?: Record<string, string>;
}

const SAFE_INDEX = /^\/m\/([a-z0-9-]{1,60})\/[0-9a-f]{16}\.json$|^\/m\/([a-z0-9-]{1,60})\/map\.json$/;
const SAFE_TILE = /^\/m\/[a-z0-9-]{1,60}\/[0-9a-f]{16}\.json$/;
const TIMEOUT_MS = 20_000;

/** The society's map index for a snapshot's `map_url`: always the latest `map.json`, so links
 * shared before spec 0030 (a content-named index) get the fast tiles too. */
export function indexUrl(url: string | null | undefined): string | null {
  const m = url ? SAFE_INDEX.exec(url) : null;
  return m ? `/m/${m[1] ?? m[2]}/map.json` : null;
}
export const isMapUrl = (url: string | null | undefined): url is string => indexUrl(url) !== null;

/** A map file, given up after 20 s so a stalled 3G connection shows the retry, not a spinner. */
async function getJson(url: string): Promise<Record<string, unknown>> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error("error");
    return (await res.json()) as Record<string, unknown>;
  } finally {
    clearTimeout(timer);
  }
}

/** One request per file per page: the plot page prefetches, the map reuses; a failure is forgotten. */
const memo = new Map<string, Promise<unknown>>();
function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  if (!memo.has(key)) memo.set(key, load().catch((err: unknown) => (memo.delete(key), Promise.reject(err))));
  return memo.get(key) as Promise<T>;
}

/** Spec 0050: a search shard (`/m/<society>/<hash>.json`), once per page. */
export const getJsonOnce = (url: string) => (SAFE_TILE.test(url) ? once(url, () => getJson(url)) : Promise.reject(new Error("error")));

/** [lng0, lat0, dlng1, dlat1, ...] in micro-degrees -> [[lng, lat], ...]. */
export function decode(flat: number[]): [number, number][] {
  const out: [number, number][] = [];
  let [x, y] = [0, 0];
  for (let i = 0; i + 1 < flat.length; i += 2) {
    x += flat[i];
    y += flat[i + 1];
    out.push([x / 1e6, y / 1e6]);
  }
  return out;
}

export const fetchIndex = (url: string, base = "") => once(base + url, () => readIndex(base + url));
async function readIndex(url: string): Promise<MapIndex> {
  const data = await getJson(url);
  if (data.v !== 3 || !Array.isArray(data.tiles) || !Array.isArray(data.blocks)) throw new Error("error");
  const blocks = (data.blocks as { b: string; count: number; hull: number[] }[]).map((b) => ({ ...b, hull: decode(b.hull) }));
  const tiles = (data.tiles as MapTile[]).filter((t) => SAFE_TILE.test(t.url));
  const list = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);
  const outlines = list<{ b: string; o: number[] }>(data.outlines).filter((o) => Array.isArray(o.o)).map((o) => ({ b: o.b, hull: decode(o.o) }));
  return { ...(data as unknown as MapIndex), blocks, outlines, tiles, landmarks: list<{ o?: unknown }>(data.landmarks).map((m) => (Array.isArray(m?.o) ? { ...m, o: decode(m.o as number[]) } : { ...m, o: undefined })) as MapIndex["landmarks"], anchors: list(data.anchors), areas: list<{ o?: unknown }>(data.areas).map((a) => (Array.isArray(a?.o) ? { ...a, o: decode(a.o as number[]) } : a)) as MapIndex["areas"], pins: (data.pins ?? {}) as MapIndex["pins"] };
}

export const fetchTile = (url: string, base = "") =>
  SAFE_TILE.test(url) ? once(base + url, () => readTile(base + url)) : Promise.reject(new Error("error"));
async function readTile(url: string): Promise<MapPlot[]> {
  const data = await getJson(url);
  if (!Array.isArray(data.plots)) throw new Error("error");
  return (data.plots as (Omit<MapPlot, "o"> & { o: number[] })[])
    .filter((p) => typeof p.c === "string" && Array.isArray(p.o) && p.o.length >= 6)
    .map((p) => ({ ...p, o: decode(p.o) }));
}

/** The web-mercator tile (x, y) holding a point, as the backend numbers them. */
export function tileOf(lng: number, lat: number, zoom: number): [number, number] {
  const n = 2 ** zoom;
  const y = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n;
  return [Math.floor(((lng + 180) / 360) * n), Math.floor(y)];
}

/** Tiles meeting the view [west, south, east, north], the one under `centre` first. */
export function tilesInView(index: MapIndex, [w, s, e, n]: number[], [lat, lng]: [number, number]): MapTile[] {
  const [x0, y0] = tileOf(w, n, index.zoom);
  const [x1, y1] = tileOf(e, s, index.zoom);
  const [cx, cy] = tileOf(lng, lat, index.zoom);
  return index.tiles
    .filter((t) => t.x >= x0 && t.x <= x1 && t.y >= y0 && t.y <= y1)
    .sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy));
}

/** The middle of an outline as [lat, lng] (the mean of its corners: plots are small and convex). */
export function middle(outline: [number, number][]): [number, number] {
  const last = outline.at(-1)!;
  const ring = outline.length > 1 && outline[0][0] === last[0] && outline[0][1] === last[1] ? outline.slice(0, -1) : outline;
  const lng = ring.reduce((s, p) => s + p[0], 0) / ring.length;
  const lat = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  return [Number(lat.toFixed(6)), Number(lng.toFixed(6))];
}

export const directionsTo = ([lat, lng]: [number, number]) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

/** "0.2 km": distances always in km to one decimal (a few metres reads as "0.1 km"). */
export const km = (metres: number) => `${Math.max(0.1, Math.round(metres / 100) / 10).toFixed(1)} km`;

/** Metres between two [lat, lng] points (the backend's `haversine_m`). */
export function metresBetween([lat1, lng1]: number[], [lat2, lng2]: number[]) {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return Math.round(12_742_000 * Math.asin(Math.sqrt(a)));
}

/** Amenity colour by kind, as on the admin map; any other kind is dark grey. */
export const KIND_COLOURS: Record<string, string> = {
  mosque: "#7c3aed", school: "#2563eb", hospital: "#dc2626", park: "#15803d", ground: "#0d9488",
  graveyard: "#525252", commercial: "#ea580c", gate: "#111827",
};
/** Spec 0051: anchor pins and rows, a red apart from every amenity kind, as on the admin map. */
export const ANCHOR_COLOUR = "#e11d48";
/** Block boundaries, a colour of their own so they stand apart from the white plot lines (Fahad, 2026-12-14). */
export const BLOCK_COLOUR = "#fbbf24";
/** Block lines over the satellite: white on a dark edge, so they read on bare land and built-up blocks alike (Fahad, 2026-12-16). */
export const BLOCK_LINE = { colour: "#ffffff", edge: "#111111" };

/** While the buyer reads the plot page: the map code, the index and the plot's own tile, so the
 * map opens at once (all immutable or 5-minute cached files, about 60 KB in all). */
export function prefetchMap(mapUrl: string | null | undefined, [lat, lng]: [number, number], loadCode: () => Promise<unknown>) {
  const url = indexUrl(mapUrl);
  if (!url) return;
  const idle = (window as { requestIdleCallback?: (f: () => void, o: { timeout: number }) => void }).requestIdleCallback;
  const go = () => {
    void loadCode().catch(() => {});
    fetchIndex(url).then((i) => tilesInView(i, [lng, lat, lng, lat], [lat, lng]).forEach((t) => void fetchTile(t.url).catch(() => {})), () => {});
  };
  if (idle) idle(go, { timeout: 3000 });
  else setTimeout(go, 1500);
}

/** Spec 0050: where the whole society map opens, the middle of its plot tiles (else its landmarks). */
export function centreOf(index: Pick<MapIndex, "zoom" | "tiles" | "landmarks">): [number, number] | null {
  const n = 2 ** index.zoom;
  if (index.tiles.length) {
    const x = index.tiles.reduce((a, t) => a + t.x + 0.5, 0) / index.tiles.length;
    const y = index.tiles.reduce((a, t) => a + t.y + 0.5, 0) / index.tiles.length;
    const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n))) * 180) / Math.PI;
    return [lat, (x / n) * 360 - 180];
  }
  const l = index.landmarks;
  return l.length ? [l.reduce((a, m) => a + m.lat, 0) / l.length, l.reduce((a, m) => a + m.lng, 0) / l.length] : null;
}

/** Area centroid and area of a simple polygon (screen points, or [lng, lat] for a block's middle). */
export function centroid(poly: [number, number][]): { at: [number, number]; area: number } {
  let a = 0, cx = 0, cy = 0;
  poly.forEach(([x0, y0], i) => {
    const [x1, y1] = poly[(i + 1) % poly.length], c = x0 * y1 - x1 * y0;
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c;
  });
  return Math.abs(a) < 1e-9 ? { at: poly[0] ?? [0, 0], area: 0 } : { at: [cx / (3 * a), cy / (3 * a)], area: Math.abs(a) / 2 };
}
/** Two screen boxes [x0, y0, x1, y1] touch. */
export const overlaps = (a: number[], b: number[]) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
