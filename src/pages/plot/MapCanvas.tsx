import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./societyMap.css";
import type { PlotSnapshot } from "./plotData";
import { directionsTo, fetchIndex, fetchTile, indexUrl, KIND_COLOURS, middle, tilesInView, type MapIndex, type MapPlot, type MapTile } from "./societyMap";

const LIVE = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const START_ZOOM = 19;
const LABEL_ZOOM = 19;
/** Below this zoom only block outlines and amenities (a few KB); plots load from here, tile by tile. */
export const PLOT_ZOOM = 16;
const MAX_LABELS = 300;
const clean = (s: string) => s.replace(/[<>&"]/g, "");
const pin = (text: string) => L.divIcon({ className: "", iconSize: [0, 0], html: `<span class="society-pin">${clean(text)}</span>` });
const tag = (n: string) => L.divIcon({ className: "society-label", iconSize: [0, 0], html: `<span>${clean(n)}</span>` });

export interface Picked {
  name: string;
  go: string;
}

interface Props {
  plot: PlotSnapshot;
  /** A tapped plot, or null for the buyer's own plot. */
  onPick: (p: Picked | null) => void;
  onFail: () => void;
  /** Bumped by the "This plot" button. */
  home: number;
}

type Row = MapPlot & { b: string; mid: [number, number] };
const blockOf = (code: string, own: PlotSnapshot) => code.slice(code.indexOf("-") + 1).split("-")[0] || own.block;

/** Spec 0025, loaded only when the map opens: today's imagery, the plot's own block first and
 * the others as they come into view, a pin with the tapped plot's number, numbers when zoomed in. */
export default function MapCanvas({ plot, onPick, onFail, home }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const goHome = useRef<() => void>(() => {});

  useEffect(() => {
    if (!box.current) return;
    const ctrl = new AbortController();
    const own = `${plot.block}-${plot.plot_no}`;
    const map = L.map(box.current, { zoomControl: false, maxZoom: 21, renderer: L.canvas({ tolerance: 8 }) }).setView(plot.centroid, START_ZOOM);
    map.attributionControl.setPrefix(false);
    // Esri serves a "Map data not yet available" tile at zoom 19 over Faisal Hills: stretch 18 instead.
    L.tileLayer(LIVE, { maxNativeZoom: 18, maxZoom: 21, attribution: `© ${plot.imagery.attribution}` }).addTo(map);
    const marker = L.marker(plot.centroid, { icon: pin(own), interactive: false, keyboard: false }).addTo(map);
    let pinned = plot.code;
    const rows: Row[] = [];
    const labels = L.layerGroup().addTo(map);
    const relabel = () => {
      labels.clearLayers();
      if (map.getZoom() < LABEL_ZOOM) return;
      const view = map.getBounds();
      const c = map.getCenter();
      rows.filter((r) => r.n && r.c !== pinned && view.contains(r.mid))
        .sort((a, b) => c.distanceTo(a.mid) - c.distanceTo(b.mid))
        .slice(0, MAX_LABELS)
        .forEach((r) => L.marker(r.mid, { icon: tag(r.n!), interactive: false, keyboard: false }).addTo(labels));
    };
    const pick = (r: Row | null) => {
      pinned = r?.c ?? plot.code;
      marker.setLatLng(r ? r.mid : plot.centroid).setIcon(pin(r ? `${r.b}-${r.n}` : own));
      onPick(r ? { name: `${r.b}-${r.n}`, go: directionsTo(r.mid) } : null);
      relabel();
    };
    goHome.current = () => {
      map.setView(plot.centroid, START_ZOOM);
      pick(null);
    };
    const add = (plots: MapPlot[]) => {
      for (const p of plots) {
        const r: Row = { ...p, b: blockOf(p.c, plot), mid: middle(p.o) };
        const mine = p.c === plot.code;
        rows.push(r);
        L.polygon(p.o.map(([lng, lat]) => [lat, lng] as [number, number]), {
          color: mine ? "#c42f4b" : "#ffffff", weight: mine ? 3 : 1.5, fillColor: "#c42f4b", fillOpacity: mine ? 0.3 : 0.08,
        }).on("click", () => p.n && pick(mine ? null : r)).addTo(map);
      }
      relabel();
    };
    const loaded = new Set<string>();
    let index: MapIndex | null = null;
    const load = (t: MapTile) => {
      if (loaded.has(t.url)) return;
      loaded.add(t.url);
      fetchTile(t.url).then((rows) => !ctrl.signal.aborted && add(rows), () => loaded.delete(t.url)); // retried on the next pan
    };
    const loadInView = () => {
      if (!index || map.getZoom() < PLOT_ZOOM) return;
      const b = map.getBounds();
      const c = map.getCenter();
      tilesInView(index, [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()], [c.lat, c.lng]).forEach(load);
    };
    const overview = (i: MapIndex) => {
      for (const b of i.blocks) {
        if (b.hull.length < 3) continue;
        L.polygon(b.hull.map(([lng, lat]) => [lat, lng] as [number, number]), { color: "#ffffff", weight: 2, fill: false, interactive: false }).addTo(map);
      }
      for (const m of i.landmarks) {
        L.circleMarker([m.lat, m.lng], { radius: 6, weight: 2, color: "#fff", fillColor: KIND_COLOURS[m.kind] ?? "#262626", fillOpacity: 1 })
          .bindTooltip(m.name.replace(/[<>&"]/g, "")).addTo(map);
      }
    };
    map.on("moveend", () => (loadInView(), relabel()));
    fetchIndex(indexUrl(plot.map_url) ?? "").then((i) => {
      if (ctrl.signal.aborted) return;
      index = i;
      overview(i);
      loadInView(); // the buyer's own tile first: the view is centred on the plot
    }, () => !ctrl.signal.aborted && onFail());
    return () => {
      ctrl.abort();
      map.remove();
    };
  }, [plot, onPick, onFail]);

  useEffect(() => {
    if (home) goHome.current();
  }, [home]);

  return <div ref={box} dir="ltr" className="absolute inset-0" data-testid="society-map" />;
}
