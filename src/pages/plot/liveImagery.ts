/** Today's satellite photo (decisions 2026-12-17): Google 2D tiles, newer here (2026) than Esri's (2023 to 2025),
 * when the key is set and a session opens; Esri otherwise, and after Google starts failing (the 3,000 a day cap).
 * History (Wayback), share pictures and previews stay on Esri: Google's terms forbid storing or exporting its tiles. */
import { useEffect, useState } from "react";
import type * as Leaflet from "leaflet";
import { ESRI_TILES, GOOGLE_TILES_KEY } from "@/config/site";

export interface Live { url: string; credit: string }

export const ESRI: Live = { url: ESRI_TILES, credit: "Imagery © Esri, Maxar, Earthstar Geographics" };
const API = "https://tile.googleapis.com";
const STORE = "rh-google-tiles";
const key = encodeURIComponent(GOOGLE_TILES_KEY);
let opened: Promise<Live> | null = null;

/** Google's session, kept on the phone until an hour before it expires, so a return visit costs no extra call. */
async function session(): Promise<string> {
  const kept = JSON.parse(localStorage.getItem(STORE) ?? "null") as { session: string; expiry: string } | null;
  if (kept && Number(kept.expiry) * 1000 > Date.now() + 3_600_000) return kept.session;
  const res = await fetch(`${API}/v1/createSession?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mapType: "satellite", language: "en-US", region: "PK" }),
  });
  if (!res.ok) throw new Error(`google session ${res.status}`);
  const made = (await res.json()) as { session: string; expiry: string };
  localStorage.setItem(STORE, JSON.stringify(made));
  return made.session;
}

/** Google's tiles and the credit its viewport call names for the area around `at`; Esri on any failure. */
export function liveImagery([lat, lng]: [number, number]): Promise<Live> {
  opened ??= (async () => {
    if (!GOOGLE_TILES_KEY) return ESRI;
    const s = await session();
    const box = `zoom=17&north=${lat + 0.01}&south=${lat - 0.01}&east=${lng + 0.01}&west=${lng - 0.01}`;
    const view = await fetch(`${API}/tile/v1/viewport?session=${s}&key=${key}&${box}`).then((r) => (r.ok ? r.json() : {}));
    const copyright = (view as { copyright?: string }).copyright;
    return { url: `${API}/v1/2dtiles/{z}/{x}/{y}?session=${s}&key=${key}`, credit: `Google Maps${copyright ? ` · ${copyright}` : ""}` };
  })().catch(() => ESRI);
  return opened;
}

/** The live photo for a React view; Esri until Google's session is known. */
export function useLiveImagery(at: [number, number]): [Live, () => void] {
  const [live, setLive] = useState<Live | null>(null);
  useEffect(() => void liveImagery(at).then(setLive), [at]);
  return [live ?? ESRI, () => setLive(ESRI)];
}

/** Adds the live photo to a Leaflet map once known; three failed tiles switch it to Esri for good. */
export function addLiveLayer(L: typeof Leaflet, map: Leaflet.Map, at: [number, number], options: Leaflet.TileLayerOptions, signal: AbortSignal) {
  map.getPane("tilePane")?.setAttribute("data-clarity-mask", "true"); // no map imagery in recordings (decisions 2026-12-17)
  void liveImagery(at).then((live) => {
    if (signal.aborted) return;
    const layer = L.tileLayer(live.url, { ...options, attribution: live.credit }).addTo(map).bringToBack();
    let failed = 0;
    layer.on("tileerror", () => {
      if (++failed !== 3 || live.url === ESRI.url) return;
      map.attributionControl?.removeAttribution(live.credit).addAttribution(ESRI.credit);
      layer.setUrl(ESRI.url);
    });
  });
}
