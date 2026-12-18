/** Spec 0036: make mode (`…/#make`), loaded only when a dealer opens it. Draws the three share
 * pictures on the phone from the snapshot and the society's public map tiles, then shares them
 * (Web Share with files) or saves them (download), each with a QR code to this plot. Nothing is uploaded or stored. */
import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";
import logoUrl from "@/assets/brand/righthand-logo-light.svg";
import type { PlotSnapshot } from "../plotData";
import { fetchIndex, fetchTile, indexUrl, tilesInView, type MapPlot } from "../societyMap";
import { draw, type Size } from "./draw";
import { REACH_M, roadDistances } from "./roads";
import { fetchStreets } from "../streets";
import { brandText, captionLines, demandOf, markOf } from "./scene";
import { countMade, NUDGE_AFTER } from "./nudge";
import { plotQrUrl, qrMatrix } from "@/pages/map/dealer/qr";

const SIZES: Size[] = ["status", "feed", "square"];
type Picture = { size: Size; file: File; url: string };
type State = { kind: "loading" } | { kind: "ready"; pictures: Picture[] } | { kind: "failed" | "unavailable" };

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
export default function MakeImages({ plot, t, locale, back = t("plot.make.back"), signup, onMap }: { plot: PlotSnapshot; t: Translate; locale: string; back?: string; signup?: string; onMap?: boolean }) {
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
  const [made, setMade] = useState(0);
  const ready = state.kind === "ready";
  useEffect(() => void (ready && signup && setMade(countMade())), [ready, signup]);
  const files = state.kind === "ready" ? state.pictures.map((p) => p.file) : [];
  const canShare = files.length > 0 && !!navigator.canShare?.({ files });
  const button = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 font-bold";
  return (
    <main className="mx-auto max-w-[720px] space-y-3 px-4 pt-4" data-testid="make-images">
      <h1 className="text-2xl font-bold leading-tight">{t("plot.make.title")}</h1>
      <p className="text-sm text-neutral-500">{t("plot.make.help")}</p>
      {state.kind === "loading" && <p role="status" className="text-sm">{t("plot.make.loading")}</p>}
      {state.kind === "failed" && (
        <>
          <p role="alert" className="text-sm font-bold text-primary-700">{t("plot.make.failed")}</p>
          <button type="button" className={`${button} border-[1.5px] border-neutral-900 bg-white`} onClick={() => { setState({ kind: "loading" }); setAttempt((n) => n + 1); }}>
            {t("plot.make.retry")}
          </button>
        </>
      )}
      {state.kind === "unavailable" && <p role="status" className="text-sm font-bold">{t("plot.make.unavailable")}</p>}
      {state.kind === "ready" && (
        <>
          {signup && made >= NUDGE_AFTER && (
            <a href={signup} data-testid="make-nudge" className="block rounded-xl bg-neutral-900 px-4 py-3 text-center text-sm font-bold text-white">
              {t("plot.make.nudge", { count: made })}
            </a>
          )}
          {canShare && (
            <button type="button" className={`${button} w-full bg-secondary-500 text-neutral-900`} onClick={() => void navigator.share({ files }).catch(() => {})}>
              <Share2 aria-hidden="true" className="h-5 w-5" />{t("plot.make.share")}
            </button>
          )}
          <ul data-clarity-mask="true" className="grid grid-cols-3 gap-2">
            {state.pictures.map((p) => (
              <li key={p.size} className="space-y-1">
                <img src={p.url} data-testid={`make-${p.size}`} alt={t(`plot.make.size.${p.size}`)} className="w-full rounded-lg border border-neutral-100" />
                <a href={p.url} download={p.file.name} aria-label={`${t("plot.make.save")}: ${t(`plot.make.size.${p.size}`)}`} className={`${button} border-[1.5px] border-neutral-900 bg-white text-xs`}>
                  <Download aria-hidden="true" className="h-4 w-4" />{t(`plot.make.size.${p.size}`)}
                </a>
              </li>
            ))}
          </ul>
          {signup && (
            <a href={signup} data-testid="make-signup" className={`${button} w-full flex-col gap-0 border-[1.5px] border-neutral-900 bg-white py-2 text-center text-sm`}>
              {t("plot.make.nameOn")}<span className="text-xs font-normal text-neutral-500">{t("plot.make.nameOnHelp")}</span>
            </a>
          )}
        </>
      )}
      <a href="#" className="inline-flex min-h-11 items-center text-sm font-bold underline">{back}</a>
    </main>
  );
}
