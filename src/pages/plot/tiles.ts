/** Web Mercator tiles for a small box around a plot (spec 0021). Pure, no map library. */
const TILE = 256;

export interface Tile {
  url: string;
  left: number;
  top: number;
}

/** World pixel of [lat, lng] at a zoom. */
export function toPixel(lat: number, lng: number, zoom: number): [number, number] {
  const scale = TILE * 2 ** zoom;
  const sin = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale;
  return [((lng + 180) / 360) * scale, y];
}

/** The tiles that cover a w x h box centred on `centre`, each with its offset in the box. */
export function tilesFor(template: string, centre: [number, number], zoom: number, w: number, h: number): Tile[] {
  const [cx, cy] = toPixel(centre[0], centre[1], zoom);
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const tiles: Tile[] = [];
  for (let ty = Math.floor(y0 / TILE); ty <= Math.floor((y0 + h) / TILE); ty++) {
    for (let tx = Math.floor(x0 / TILE); tx <= Math.floor((x0 + w) / TILE); tx++) {
      const url = template.replace("{z}", String(zoom)).replace("{x}", String(tx)).replace("{y}", String(ty));
      tiles.push({ url, left: Math.round(tx * TILE - x0), top: Math.round(ty * TILE - y0) });
    }
  }
  return tiles;
}

/** SVG `points` for a GeoJSON ring ([lng, lat] pairs) in the same box. */
export function outlinePoints(ring: number[][], centre: [number, number], zoom: number, w: number, h: number): string {
  const [cx, cy] = toPixel(centre[0], centre[1], zoom);
  return ring
    .map(([lng, lat]) => {
      const [px, py] = toPixel(lat, lng, zoom);
      return `${(px - cx + w / 2).toFixed(1)},${(py - cy + h / 2).toFixed(1)}`;
    })
    .join(" ");
}
