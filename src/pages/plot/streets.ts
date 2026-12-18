/** Backend spec 0062: the society's streets, from their own file (`index.streets`), loaded with
 * this code only once the map reaches plot zoom, so the first screen pays nothing for them. */
import type * as Leaflet from "leaflet";
import { decode, getJsonOnce } from "./societyMap";

export type Road = { o: [number, number][]; name?: string; w?: number };
const WIDTH_M = 8; // a street the plan gives no width
const NAME_ZOOM = 18;
const MAX_NAMES = 60;

/** The street lines a streets file holds; none without a file. */
export async function fetchStreets(url: string | null | undefined): Promise<Road[]> {
  if (!url) return [];
  const { streets } = (await getJsonOnce(url)) as { streets?: { o?: unknown }[] };
  return (Array.isArray(streets) ? streets : []).filter((r) => Array.isArray(r?.o) && r.o.length >= 4).map((r) => ({ ...r, o: decode(r.o as number[]) }));
}

/** A street's band in screen pixels: its width at this zoom and latitude, never under 2. */
export const bandPx = (w: number | undefined, lat: number, zoom: number) =>
  Math.max(2, (w ?? WIDTH_M) / ((156_543.03 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoom));

/** Where the name sits on screen points: the middle of the longest piece, turned along it and never upside down. */
export function nameAt(pts: { x: number; y: number }[]): { x: number; y: number; deg: number } {
  let best = 0;
  for (let i = 1; i + 1 < pts.length; i++) if (Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y) > Math.hypot(pts[best + 1].x - pts[best].x, pts[best + 1].y - pts[best].y)) best = i;
  const [a, b] = [pts[best], pts[best + 1]];
  const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, deg: deg > 90 ? deg - 180 : deg < -90 ? deg + 180 : deg };
}

/** See-through grey bands under the plots, as wide as the street, so the satellite road still shows (Fahad
 * 2026-12-18); names along them when zoomed in. */
export function addStreets(L: typeof Leaflet, map: Leaflet.Map, roads: Road[]) {
  map.createPane("streets").style.zIndex = "350"; // above the photo, below plots and block lines
  const renderer = L.canvas({ pane: "streets" });
  const lines = roads.map((r) => L.polyline(r.o.map(([lng, lat]) => [lat, lng] as [number, number]), { renderer, color: "#dcdcdc", opacity: 0.35, interactive: false }).addTo(map));
  const names = L.layerGroup().addTo(map);
  const lat = map.getCenter().lat;
  const restyle = () => lines.forEach((l, i) => l.setStyle({ weight: bandPx(roads[i].w, lat, map.getZoom()) }));
  const rename = () => {
    names.clearLayers();
    if (map.getZoom() < NAME_ZOOM) return;
    const view = map.getBounds();
    roads.filter((r) => r.name && r.o.some(([lng, lat]) => view.contains([lat, lng]))).slice(0, MAX_NAMES).forEach((r) => {
      const at = nameAt(r.o.map(([lng, lat]) => map.latLngToContainerPoint([lat, lng])));
      const html = `<span style="transform:translate(-50%,-50%) rotate(${at.deg.toFixed(1)}deg)">${r.name!.replace(/[<>&"]/g, "")}</span>`;
      L.marker(map.containerPointToLatLng([at.x, at.y]), { icon: L.divIcon({ className: "society-label", iconSize: [0, 0], html }), interactive: false, keyboard: false }).addTo(names);
    });
  };
  map.on("zoomstart", () => names.clearLayers()).on("zoomend", restyle).on("moveend", rename);
  restyle();
  rename();
}
