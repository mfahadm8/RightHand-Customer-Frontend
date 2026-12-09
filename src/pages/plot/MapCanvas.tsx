import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./societyMap.css";
import type { PlotSnapshot } from "./plotData";
import { directionsTo, fetchBlocks, fetchPlots, middle, type MapBlock, type MapPlot } from "./societyMap";

const LIVE = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const START_ZOOM = 19;
const LABEL_ZOOM = 19;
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

type Row = MapPlot & { mid: [number, number] };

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
        const r: Row = { ...p, mid: middle(p.o) };
        const mine = p.c === plot.code;
        rows.push(r);
        L.polygon(p.o.map(([lng, lat]) => [lat, lng] as [number, number]), {
          color: mine ? "#c42f4b" : "#ffffff", weight: mine ? 3 : 1.5, fillColor: "#c42f4b", fillOpacity: mine ? 0.3 : 0.08,
        }).on("click", () => p.n && pick(mine ? null : r)).addTo(map);
      }
      relabel();
    };
    const loaded = new Set<string>();
    let blocks: MapBlock[] = [];
    const load = (b: MapBlock) => {
      if (loaded.has(b.url)) return;
      loaded.add(b.url);
      fetchPlots(b.url, ctrl.signal).then(add, () => loaded.delete(b.url)); // retried on the next pan
    };
    const loadInView = () => {
      const view = map.getBounds();
      blocks.filter((b) => view.intersects([[b.box[1], b.box[0]], [b.box[3], b.box[2]]])).forEach(load);
    };
    map.on("moveend", () => (loadInView(), relabel()));
    fetchBlocks(plot.map_url ?? "", ctrl.signal).then((all) => {
      blocks = all;
      const first = all.find((b) => b.b === plot.block);
      if (first) load(first);
      loadInView();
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
