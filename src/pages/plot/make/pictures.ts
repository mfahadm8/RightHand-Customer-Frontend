/** Spec 0036: the three share pictures, drawn on the phone from the snapshot and the society's public map tiles.
 * Nothing is uploaded or stored. Used by make mode and the map's Share pop-up (spec 0064). */
import { useEffect, useState } from "react";
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";
import logoUrl from "@/assets/brand/righthand-logo-light.svg";
import type { PlotSnapshot } from "../plotData";
import { fetchIndex, fetchTile, indexUrl, tilesInView, type MapPlot } from "../societyMap";
import { draw, type Size } from "./draw";
import { REACH_M, roadDistances } from "./roads";
import { fetchStreets } from "../streets";
import { brandText, captionLines, demandOf, markOf } from "./scene";
import { plotQrUrl, qrMatrix } from "@/pages/map/dealer/qr";

const SIZES: Size[] = ["status", "feed", "square"];
export type Picture = { size: Size; file: File; url: string };
export type State = { kind: "loading" } | { kind: "ready"; pictures: Picture[] } | { kind: "failed" | "unavailable" };

const image = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => Object.assign(new Image(), { onload: function (this: HTMLImageElement) { ok(this); }, onerror: fail, src }));

/** The plots and amenities within reach of the plot, from the tiles the map page uses. */
async function around(plot: PlotSnapshot) {
  const url = indexUrl(plot.map_url);
  if (!url) return null;
  const [lat, lng] = plot.centroid, d = REACH_M / 111_000, dl = d / Math.cos((lat * Math.PI) / 180);
  const index = await fetchIndex(url);
  // Each tile gives up after 20 s; the pictures use the tiles that came (the plot's own comes first).
  const got = await Promise.allSettled(tilesInView(index, [lng - dl, lat - d, lng + dl, lat + d], [lat, lng]).map((t) => fetchTile(t.url)));
  const tiles = got.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  if (!tiles.length) throw new Error("no_tiles");
  const seen = new Set<string>([plot.code]);
  const plots = tiles.flat().filter((p: MapPlot) => !seen.has(p.c) && seen.add(p.c));
  const names = new Map(index.blocks.map((b) => [b.b, b.name ?? b.b]));
  const blocks = index.outlines.map((o) => ({ name: blockLabel(names.get(o.b) ?? o.b), ring: o.hull }));
  const places = [...index.landmarks, ...index.anchors.map((a) => ({ ...a, kind: "anchor" }))];
  const roads = await fetchStreets(index.streets).catch(() => []); // backend spec 0062; none: the gaps read as streets
  return { plots, landmarks: index.landmarks, places, blocks, roads };
}

/** "Block C" for "C", "Executive Block" for "EXECUTIVE", as the preview and the site say it. */
const blockLabel = (b: string) => (b.length <= 2 ? `Block ${b}` : `${b[0]}${b.slice(1).toLowerCase()} Block`);

async function make(plot: PlotSnapshot, t: Translate, locale: string, hash: string, qrLink: string): Promise<Picture[] | null> {
  const data = await around(plot);
  if (!data) return null;
  const own = plot.outline as [number, number][];
  const near = roadDistances(own, data.plots.map((p) => p.o), data.landmarks, plot.centroid);
  const mark = markOf(plot), text = brandText(mark, t);
  await Promise.all([400, 500, 700].map((w) => document.fonts?.load(`${w} 20px Poppins`).catch(() => [])));
  const scene = {
    own,
    number: String(plot.plot_no ?? ""),
    centre: plot.centroid,
    plots: data.plots,
    places: data.places.map((l) => ({ ...l, label: l.name || (t(`plot.make.place.${l.kind}` as StringKey) ?? "") })),
    lines: captionLines(plot, near, demandOf(hash), t, locale),
    brand: text ? { text, logo: await image(logoUrl).catch(() => null) } : null, // no logo: the words still say righthand.pk
    blocks: data.blocks,
    roads: data.roads,
    qr: await qrMatrix(qrLink).catch(() => null), // no QR library (offline): the pictures still come
  };
  const out: Picture[] = [];
  for (const size of SIZES) { // one at a time, so a cheap phone holds one big canvas, not three
    const canvas = document.createElement("canvas");
    draw(canvas, size, scene);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.9));
    canvas.width = 0;
    if (!blob) throw new Error("no_blob");
    const file = new File([blob], `plot-${plot.code}-${size}.jpg`, { type: "image/jpeg" });
    out.push({ size, file, url: URL.createObjectURL(blob) });
  }
  return out;
}

/** `signup`: the public map's pictures (no dealer yet) offer the sign-up hook (spec 0055). `onMap`: made on the
 * society map page, so the QR opens that page on this plot (`?plot=`); else it opens this plot page. */
/** The three pictures, drawn on the phone (spec 0036); `retry` draws them again. Also used by the map's Share
 * pop-up (spec 0064), which shows them as previews. */
export function usePictures(plot: PlotSnapshot, t: Translate, locale: string, onMap?: boolean) {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true, made: Picture[] = [];
    make(plot, t, locale, window.location.hash, plotQrUrl(window.location.href, onMap ? plot.code : undefined)).then(
      (p) => live && (made = p ?? [], setState(p ? { kind: "ready", pictures: p } : { kind: "unavailable" })),
      () => live && setState({ kind: "failed" }),
    );
    return () => ((live = false), made.forEach((p) => URL.revokeObjectURL(p.url)));
  }, [plot, t, locale, onMap, attempt]);
  return { state, retry: () => { setState({ kind: "loading" }); setAttempt((n) => n + 1); } };
}

