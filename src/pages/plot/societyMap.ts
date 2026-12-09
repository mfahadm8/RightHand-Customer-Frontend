/** The full society map on a plot page (spec 0025): an index of blocks, one static file each. */
export interface MapPlot {
  /** Plot code, block, plot number and outline ([lng, lat] pairs). */
  c: string;
  b: string;
  /** Null when the society plan shows no readable number: drawn as an outline only. */
  n: string | null;
  o: [number, number][];
}

export interface MapBlock {
  b: string;
  /** [west, south, east, north] */
  box: [number, number, number, number];
  url: string;
}

const SAFE_URL = /^\/m\/[a-z0-9-]{1,60}\/[0-9a-f]{16}\.json$/;
const TIMEOUT_MS = 20_000;

/** Only a same-site map file is ever fetched; the icon shows only for one. */
export const isMapUrl = (url: string | null | undefined): url is string => !!url && SAFE_URL.test(url);

/** A map file, given up after 20 s so a stalled 3G connection shows the retry, not a spinner. */
async function getJson(url: string, signal: AbortSignal): Promise<Record<string, unknown>> {
  if (!isMapUrl(url)) throw new Error("error");
  // Old Android WebViews lack AbortSignal.any/timeout: one controller, aborted by either.
  const ctrl = new AbortController();
  const stop = () => ctrl.abort();
  const timer = setTimeout(stop, TIMEOUT_MS);
  signal.addEventListener("abort", stop);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error("error");
    return (await res.json()) as Record<string, unknown>;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", stop);
  }
}

export async function fetchBlocks(url: string, signal: AbortSignal): Promise<MapBlock[]> {
  const data = await getJson(url, signal);
  if (!Array.isArray(data.blocks)) throw new Error("error");
  return (data.blocks as MapBlock[]).filter((b) => isMapUrl(b.url) && Array.isArray(b.box) && b.box.length === 4);
}

export async function fetchPlots(url: string, signal: AbortSignal): Promise<MapPlot[]> {
  const data = await getJson(url, signal);
  if (!Array.isArray(data.plots)) throw new Error("error");
  return (data.plots as MapPlot[]).filter((p) => (typeof p.n === "string" || p.n === null) && Array.isArray(p.o) && p.o.length >= 3);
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
