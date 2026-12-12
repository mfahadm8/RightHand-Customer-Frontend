/** The satellite photo under the share pictures: today's imagery tiles around the plot, drawn
 * before the plan (Fahad, 2026-12-12: the plain plan boxes are not shareable). */
import { ESRI_KEY } from "@/config/site";
import { toPixel } from "../tiles";

export const PHOTO = ESRI_KEY
  ? `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${encodeURIComponent(ESRI_KEY)}`
  : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
/** Zoom 18 is the sharpest Esri serves over these societies (19 says "not yet available"). */
export const PHOTO_ZOOM = 18;

/** A tile's corners as [lng, lat]: north-west, north-east, south-west. */
export interface PhotoTile { url: string; nw: [number, number]; ne: [number, number]; sw: [number, number] }

const lngOf = (x: number, z: number) => (x / 2 ** z) * 360 - 180;
const latOf = (y: number, z: number) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;

/** The tiles that cover a circle of `metres` around [lat, lng]. */
export function photoTiles([lat, lng]: [number, number], metres: number, z = PHOTO_ZOOM, template = PHOTO): PhotoTile[] {
  const [cx, cy] = toPixel(lat, lng, z);
  const r = metres / ((156_543.03 * Math.cos((lat * Math.PI) / 180)) / 2 ** z); // metres to world pixels
  const out: PhotoTile[] = [];
  for (let y = Math.floor((cy - r) / 256); y <= Math.floor((cy + r) / 256); y++) {
    for (let x = Math.floor((cx - r) / 256); x <= Math.floor((cx + r) / 256); x++) {
      const url = template.replace("{z}", String(z)).replace("{x}", String(x)).replace("{y}", String(y));
      out.push({ url, nw: [lngOf(x, z), latOf(y, z)], ne: [lngOf(x + 1, z), latOf(y, z)], sw: [lngOf(x, z), latOf(y + 1, z)] });
    }
  }
  return out;
}
