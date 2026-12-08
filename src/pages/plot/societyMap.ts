/** The full society map on a plot page (spec 0024): one static file of every plot's outline. */
export interface MapPlot {
  /** Plot code, block, plot number and outline ([lng, lat] pairs). */
  c: string;
  b: string;
  n: string;
  o: [number, number][];
}

const SAFE_URL = /^\/m\/[a-z0-9-]{1,60}\/[0-9a-f]{16}\.json$/;

/** Loads the map file the snapshot names; anything but a same-site map path is refused. */
export async function fetchSocietyMap(url: string, signal: AbortSignal): Promise<MapPlot[]> {
  if (!SAFE_URL.test(url)) throw new Error("error");
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("error");
  const data = (await res.json()) as { plots?: MapPlot[] };
  if (!Array.isArray(data.plots)) throw new Error("error");
  return data.plots.filter((p) => typeof p.n === "string" && Array.isArray(p.o) && p.o.length >= 3);
}

/** The middle of an outline as [lat, lng] (the mean of its corners: plots are small and convex). */
export function middle(outline: [number, number][]): [number, number] {
  const ring = outline.length > 1 && outline[0][0] === outline.at(-1)![0] && outline[0][1] === outline.at(-1)![1] ? outline.slice(0, -1) : outline;
  const lng = ring.reduce((s, p) => s + p[0], 0) / ring.length;
  const lat = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  return [Number(lat.toFixed(6)), Number(lng.toFixed(6))];
}

export const directionsTo = ([lat, lng]: [number, number]) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
