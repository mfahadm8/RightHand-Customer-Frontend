import { useEffect, useRef } from "react";
import * as L from "leaflet";
import { addLiveLayer } from "./liveImagery";
import "leaflet/dist/leaflet.css";
import "./societyMap.css";
import { addBlockMarks } from "./blockMarks";
import type { DealerMarks } from "@/pages/map/dealer/dealerMap";
import type { PlotSnapshot } from "./plotData";
import { ANCHOR_COLOUR, BLOCK_COLOUR, BLOCK_LINE, centroid, directionsTo, fetchIndex, fetchTile, indexUrl, KIND_COLOURS, middle, tilesInView, type MapIndex, type MapPlot, type MapTile } from "./societyMap";
import { blockBounds } from "@/pages/map/societyIndex";
import { useLang } from "@/i18n/useLang";

const START_ZOOM = 19;
const LABEL_ZOOM = 19;
/** Below this zoom only block outlines and amenities (a few KB); plots load from here, tile by tile. */
export const PLOT_ZOOM = 16;
const MAX_LABELS = 300;
const clean = (s: string) => s.replace(/[<>&"]/g, "");
const pin = (text: string) => L.divIcon({ className: "", iconSize: [0, 0], html: `<span class="society-pin">${clean(text)}</span>` });
/** Spec 0060: an outline area's tint by possession, from the map's own colours. */
const AREA_TINT = { yes: KIND_COLOURS.park, no: "#c42f4b", partial: BLOCK_COLOUR, unknown: KIND_COLOURS.graveyard };
const tag = (n: string) => L.divIcon({ className: "society-label", iconSize: [0, 0], html: `<span>${clean(n)}</span>` });

export interface Picked {
  name: string;
  go: string;
  /** Spec 0050: the plot's size, when the plan gives one. */
  size?: string;
  /** Spec 0050: the plot's middle, code, block, number and outline ([lng, lat]), once its tile is drawn. */
  ll?: [number, number];
  code?: string;
  block?: string;
  no?: string;
  outline?: [number, number][];
}

/** Spec 0050: move the map to a block (bounds) or to one plot (searched); `key` changes each time. */
export interface Focus {
  key: number;
  block?: boolean;
  bounds?: [number, number][];
  at?: { ll: [number, number]; name: string; size?: string; code?: string };
  /** Drop the picked plot (the sheet's close button). */
  clear?: boolean;
}

interface Props {
  plot: PlotSnapshot;
  /** A tapped plot, or null for the buyer's own plot. */
  onPick: (p: Picked | null) => void;
  onFail: () => void;
  /** Bumped by the "This plot" button. */
  home: number;
  /** Spec 0050: how strongly the plan's colours fill the plots (0 to 1). */
  opacity?: number;
  focus?: Focus | null;
  /** Spec 0050: the plan's colours on screen with their sizes, most common first. */
  onLegend?: (entries: { fill: string; label: string }[]) => void;
  /** Spec 0053: a Gold dealer's stamps and pins (`/<society>/<handle>`). */
  dealer?: DealerMarks | null;
}

type Row = MapPlot & { b: string; mid: [number, number] };
const blockOf = (code: string, own: PlotSnapshot) => code.slice(code.indexOf("-") + 1).split("-")[0] || own.block;

/** Spec 0025, loaded only when the map opens: today's imagery, the plot's own block first and
 * the others as they come into view, a pin with the tapped plot's number, numbers when zoomed in. */
export default function MapCanvas({ plot, onPick, onFail, home, opacity = 0.35, focus, onLegend, dealer }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<L.Map | null>(null);
  const goHome = useRef<() => void>(() => {});
  const fade = useRef(opacity);
  const restyle = useRef<() => void>(() => {});
  const goTo = useRef<(f: Focus) => void>(() => {});
  const remark = useRef<() => void>(() => {});
  const { t } = useLang();
  const tr = useRef(t); // the map is built once; its area names read the current language
  tr.current = t;

  useEffect(() => {
    if (!box.current) return;
    const ctrl = new AbortController();
    const own = `${plot.block}-${plot.plot_no}`;
    const whole = !plot.code; // spec 0050: the whole society, no plot of the buyer's own
    const map = L.map(box.current, { zoomControl: false, maxZoom: 21, renderer: L.canvas({ tolerance: 8 }) }).setView(plot.centroid, whole ? PLOT_ZOOM : START_ZOOM);
    map.attributionControl.setPrefix(false);
    live.current = map;
    if (whole) L.control.zoom({ position: "bottomright" }).addTo(map);
    // Weak signal needs fewer photos (spec 0047): stretch 17, a quarter of the photo data of 18.
    addLiveLayer(L, map, plot.centroid, { maxNativeZoom: 17, maxZoom: 21 }, ctrl.signal);
    const marker = L.marker(plot.centroid, { icon: pin(own), interactive: false, keyboard: false });
    if (!whole) marker.addTo(map);
    let pinned = plot.code;
    let pending = "";
    /** Spec 0047: only the tiles on screen are drawn; a tile's rows stay in memory once fetched. */
    const drawn = new Map<string, { group: L.LayerGroup; rows: Row[] }>();
    /** Spec 0050: the tapped or searched plot is outlined in red, like the buyer's own. */
    const shapes = new Map<string, L.Polygon>();
    const red = { color: "#c42f4b", weight: 3 };
    const outline = () => shapes.forEach((s, c) => c !== plot.code && s.setStyle(c === pinned ? red : { color: "#ffffff", weight: 1 }));
    const labels = L.layerGroup().addTo(map);
    const relabel = () => {
      labels.clearLayers();
      if (map.getZoom() < LABEL_ZOOM) return;
      const view = map.getBounds();
      const c = map.getCenter();
      [...drawn.values()].flatMap((d) => d.rows).filter((r) => r.n && r.c !== pinned && view.contains(r.mid))
        .sort((a, b) => c.distanceTo(a.mid) - c.distanceTo(b.mid))
        .slice(0, MAX_LABELS)
        .forEach((r) => L.marker(r.mid, { icon: tag(r.n!), interactive: false, keyboard: false }).addTo(labels));
    };
    const pick = (r: Row | null) => {
      pinned = r?.c ?? plot.code;
      marker.setLatLng(r ? r.mid : plot.centroid).setIcon(pin(r ? `${r.b}-${r.n}` : own));
      if (r) marker.addTo(map);
      else if (whole) marker.remove();
      onPick(r ? { name: `${r.b}-${r.n}`, go: directionsTo(r.mid), size: r.s, ll: r.mid, code: r.c, block: r.b, no: r.n, outline: r.o } : null);
      outline();
      relabel();
      remark.current();
    };
    goHome.current = () => {
      map.setView(plot.centroid, whole ? PLOT_ZOOM : START_ZOOM);
      pick(null);
    };
    /** A searched plot, now drawn: outlined, and the view widened when it is bigger than the screen. */
    const landed = (r: Row) => {
      pending = "";
      pick(r);
      const s = shapes.get(r.c);
      if (s && !map.getBounds().contains(s.getBounds())) map.fitBounds(s.getBounds(), { padding: [24, 24], maxZoom: LABEL_ZOOM, animate: false });
    };
    const add = (url: string, plots: MapPlot[]) => {
      const rows = plots.map((p): Row => ({ ...p, b: blockOf(p.c, plot), mid: middle(p.o) }));
      const group = L.layerGroup(rows.map((r) => {
        const mine = r.c === plot.code;
        // Spec 0050: the plan's colour for the plot's size, like the admin map; the buyer's own plot red.
        const shape = L.polygon(r.o.map(([lng, lat]) => [lat, lng] as [number, number]), {
          color: mine ? "#c42f4b" : "#ffffff", weight: mine ? 3 : 1, fillColor: mine ? "#c42f4b" : r.fill ?? "#f0d9a6",
          fillOpacity: mine ? 0.3 : fade.current,
        }).on("click", () => r.n && pick(mine ? null : r));
        shapes.set(r.c, shape);
        return shape;
      })).addTo(map);
      drawn.set(url, { group, rows });
      const found = pending && rows.find((r) => r.c === pending);
      if (found) landed(found); // a searched plot gets its outline once its tile is drawn
      outline();
      relabel();
      legend();
    };
    let index: MapIndex | null = null;
    /** Backend spec 0062: the streets and their code load once, from plot zoom. */
    let streets = false;
    const loadStreets = () => {
      if (streets || !index?.streets || map.getZoom() < PLOT_ZOOM) return;
      const url = index.streets;
      streets = true;
      import("./streets").then((s) => s.fetchStreets(url).then((roads) => !ctrl.signal.aborted && s.addStreets(L, map, roads)))
        .catch(() => (streets = false)); // tried again on the next pan
    };
    const inView = () => {
      if (!index || map.getZoom() < PLOT_ZOOM) return [];
      const b = map.getBounds().pad(0.25);
      const c = map.getCenter();
      return tilesInView(index, [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()], [c.lat, c.lng]);
    };
    const load = (t: MapTile) => {
      if (drawn.has(t.url)) return;
      // fetchTile keeps each file for the page (a failure is retried on the next pan).
      fetchTile(t.url).then((plots) => {
        if (!ctrl.signal.aborted && !drawn.has(t.url) && inView().includes(t)) add(t.url, plots);
      }, () => {});
    };
    /** Draw the tiles on screen (the buyer's own first), drop the rest. */
    const loadInView = () => {
      const wanted = inView();
      for (const [url, d] of drawn) {
        if (wanted.some((t) => t.url === url)) continue;
        d.group.remove();
        d.rows.forEach((r) => shapes.delete(r.c));
        drawn.delete(url);
      }
      wanted.forEach(load);
    };
    const overview = (i: MapIndex) => {
      // The plan's official block lines; until a plan is traced, each block's edge from its plots (Fahad 2026-12-15).
      const lines = i.outlines.length ? i.outlines : i.blocks;
      for (const b of lines) {
        if (b.hull.length < 3) continue;
        const ring = b.hull.map(([lng, lat]) => [lat, lng] as [number, number]);
        L.polygon(ring, { color: BLOCK_LINE.edge, opacity: 0.75, weight: 6, fill: false, interactive: false }).addTo(map);
        L.polygon(ring, { color: BLOCK_LINE.colour, weight: 3, fill: false, interactive: false }).addTo(map);
      }
      // Spec 0060: areas drawn as an outline (a village inside the scheme), tinted, with name and possession.
      for (const a of i.areas) {
        if (!a.o || a.o.length < 3) continue;
        const tint = AREA_TINT[a.status] ?? AREA_TINT.unknown;
        L.polygon(a.o.map(([lng, lat]) => [lat, lng] as [number, number]), { color: tint, weight: 2, fillColor: tint, fillOpacity: 0.3, interactive: false }).addTo(map);
        const [lng, lat] = centroid(a.o).at;
        L.marker([lat, lng], { icon: tag(`${a.name ?? ""} · ${tr.current(`map.area.${a.status}`)}`), interactive: false, keyboard: false }).addTo(map);
      }
      remark.current = addBlockMarks(map, lines, () => (map.hasLayer(marker) ? marker.getLatLng() : null));
      for (const m of i.landmarks) {
        L.circleMarker([m.lat, m.lng], { radius: 6, weight: 2, color: "#fff", fillColor: KIND_COLOURS[m.kind] ?? "#262626", fillOpacity: 1 })
          .bindTooltip(m.name.replace(/[<>&"]/g, "")).addTo(map);
      }
      // Spec 0051: anchors, bigger and red, always named.
      for (const a of i.anchors) {
        L.circleMarker([a.lat, a.lng], { radius: 8, weight: 3, color: "#fff", fillColor: ANCHOR_COLOUR, fillOpacity: 1 })
          .bindTooltip(a.name.replace(/[<>&"]/g, ""), { permanent: true, direction: "top", offset: [0, -8] }).addTo(map);
      }
    };
    const legend = () => {
      if (!onLegend) return;
      const seen = new Map<string, Map<string, number>>();
      for (const d of drawn.values()) for (const r of d.rows) {
        if (!r.fill || !r.s) continue;
        const sizes = seen.get(r.fill) ?? new Map<string, number>();
        sizes.set(r.s, (sizes.get(r.s) ?? 0) + 1);
        seen.set(r.fill, sizes);
      }
      const total = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);
      onLegend([...seen].sort((a, b) => total(b[1]) - total(a[1])).slice(0, 6)
        .map(([fill, sizes]) => ({ fill, label: [...sizes].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k).join(", ") })));
    };
    restyle.current = () => {
      for (const d of drawn.values()) d.group.eachLayer((l) => (l as L.Polygon).options.fillColor !== "#c42f4b" && (l as L.Polygon).setStyle({ fillOpacity: fade.current }));
    };
    goTo.current = (f: Focus) => {
      if (f.clear) return pick(null);
      // A block opens at plot zoom (its plots drawn); "All blocks" shows the outlines.
      if (f.bounds?.length) map.fitBounds(L.latLngBounds(f.bounds), { padding: [16, 16], maxZoom: 17, animate: false });
      if (f.bounds?.length && f.block && map.getZoom() < PLOT_ZOOM) map.setZoom(PLOT_ZOOM);
      if (!f.at) return;
      map.setView(f.at.ll, LABEL_ZOOM);
      pinned = pending = f.at.code ?? "";
      marker.setLatLng(f.at.ll).setIcon(pin(f.at.name)).addTo(map);
      onPick({ name: f.at.name, go: directionsTo(f.at.ll), size: f.at.size, ll: f.at.ll });
      const there = [...drawn.values()].flatMap((d) => d.rows).find((r) => r.c === pending);
      if (there) landed(there);
      outline();
    };
    map.on("zoomstart", () => labels.clearLayers()); // numbers would be moved on every zoom frame
    map.on("moveend", () => (loadInView(), relabel(), loadStreets()));
    fetchIndex(indexUrl(plot.map_url) ?? "").then((i) => {
      if (ctrl.signal.aborted) return;
      index = i;
      overview(i);
      // Outline first (Fahad 2026-12-15): the whole society on screen; plots load from PLOT_ZOOM.
      if (whole && !pinned && !pending && i.tiles.length) map.fitBounds(L.latLngBounds(blockBounds(i)), { maxZoom: PLOT_ZOOM - 1, animate: false });
      loadInView(); // the buyer's own tile first: the view is centred on the plot
      loadStreets();
    }, () => !ctrl.signal.aborted && onFail());
    return () => {
      ctrl.abort();
      live.current = null;
      map.remove();
    };
  }, [plot, onPick, onFail, onLegend]);
  // Spec 0053: the dealer's stamps and pins load only on a dealer map, never on the plain one;
  // their drawing code comes with the dealer's own chunk.
  useEffect(() => {
    if (!live.current || !dealer) return;
    const group = dealer.draw({ marker: L.marker, divIcon: L.divIcon, layerGroup: L.layerGroup }, live.current);
    return () => void group.remove();
  }, [dealer, plot]);

  useEffect(() => {
    if (home) goHome.current();
  }, [home]);

  useEffect(() => {
    fade.current = opacity;
    restyle.current();
  }, [opacity]);

  useEffect(() => {
    if (focus) goTo.current(focus);
  }, [focus]);

  return <div ref={box} dir="ltr" className="absolute inset-0" data-testid="society-map" />;
}
