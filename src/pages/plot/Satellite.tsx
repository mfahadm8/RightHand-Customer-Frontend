import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";
import type { PlotSnapshot } from "./plotData";
import { fitZoom, outlinePoints, tilesFor } from "./tiles";
import { ESRI_KEY } from "../../config/site";
import { sendOnce } from "@/tracking/beacon";

/** Today's Esri imagery, licensed through our ArcGIS key when set; the snapshot's tile_url serves the dated Wayback releases. */
const LIVE = ESRI_KEY
  ? `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${encodeURIComponent(ESRI_KEY)}`
  : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";

interface ViewProps {
  plot: PlotSnapshot;
  release: number | null;
  zoom: number;
  w: number;
  h: number;
}

/** Deepest zoom with tiles here: today's imagery stops at 18 ("Map data not yet available" at 19)
 * and older Wayback releases at 17 (404 at 18), so deeper views upscale those tiles. */
const MAX_LIVE = 18;
const MAX_RELEASE = 17;

/** One dated view: the tiles around the plot and its outline. Images load lazily. */
export function SatView({ plot, release, zoom, w, h }: ViewProps) {
  const template = release === null ? LIVE : plot.imagery.tile_url.replace("{release}", String(release));
  const z = Math.min(zoom, release === null ? MAX_LIVE : MAX_RELEASE);
  const s = 2 ** (zoom - z), vw = w / s, vh = h / s;
  return (
    <div className="absolute inset-0 overflow-hidden bg-neutral-700">
      <div className="absolute left-0 top-0" style={{ width: vw, height: vh, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        {tilesFor(template, plot.centroid, z, vw, vh).map((tile) => (
          <img key={tile.url} src={tile.url} alt="" loading="lazy" width={256} height={256} className="absolute max-w-none" style={{ left: tile.left, top: tile.top }} />
        ))}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon points={outlinePoints(plot.outline, plot.centroid, zoom, w, h)} fill="rgb(220 66 95 / 0.15)" stroke="#dc425f" strokeWidth="3" />
      </svg>
    </div>
  );
}

const W = 358;
const H = 250;
const year = (date: string) => date.slice(0, 4);

interface CompareProps {
  plot: PlotSnapshot;
  then: number;
  labels: { now: string; drag: string; expand: string; close: string };
}

/** The compare in the page; the expand button opens the same compare full screen (Esc or X closes). */
export function Compare(props: CompareProps) {
  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!full) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => (document.removeEventListener("keydown", esc), void (document.body.style.overflow = ""));
  }, [full]);
  const button = "absolute z-10 grid h-11 w-11 place-items-center rounded-full bg-neutral-900/80 text-white";
  return (
    <>
      <CompareView {...props} w={W} h={H} className="mx-auto h-[250px] max-w-[358px] rounded-xl">
        <button type="button" onClick={() => setFull(true)} aria-label={props.labels.expand} className={`${button} bottom-2 left-2`}>
          <Maximize2 size={18} aria-hidden="true" />
        </button>
      </CompareView>
      {full && (
        <div role="dialog" aria-modal="true" aria-label={props.labels.drag} className="fixed inset-0 z-50 bg-neutral-900">
          <CompareView {...props} w={window.innerWidth} h={window.innerHeight} className="h-full w-full">
            <button type="button" onClick={() => setFull(false)} aria-label={props.labels.close} autoFocus className={`${button} bottom-4 left-4`}>
              <X size={20} aria-hidden="true" />
            </button>
          </CompareView>
        </div>
      )}
    </>
  );
}

/** Then (left) and now (right), split by an accessible range input the buyer drags. */
function CompareView({ plot, then, labels, w, h, className, children }: CompareProps & { w: number; h: number; className: string; children: React.ReactNode }) {
  const [split, setSplit] = useState(50);
  const old = plot.imagery.versions[then];
  const zoom = fitZoom(plot.outline, plot.centroid[0], Math.min(w, h), 18); // a big commercial site fits too
  return (
    // Always left to right: "then" is on the left in every language, so the drag follows the finger.
    <div dir="ltr" className={`relative overflow-hidden focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-neutral-900 ${className}`}>
      <SatView plot={plot} release={null} zoom={zoom} w={w} h={h} />
      {old && (
        <div className="absolute inset-y-0 left-0 overflow-hidden border-r-[3px] border-white" style={{ width: `${split}%` }}>
          <div className="absolute inset-y-0 left-0" style={{ width: w }}>
            <SatView plot={plot} release={old.release} zoom={zoom} w={w} h={h} />
          </div>
        </div>
      )}
      {old && <span className="absolute left-2 top-2 rounded-md bg-neutral-900/80 px-2 py-0.5 text-xs font-bold text-white">{year(old.date)}</span>}
      <span className="absolute right-2 top-2 rounded-md bg-neutral-900/80 px-2 py-0.5 text-xs font-bold text-white">{labels.now}</span>
      {plot.business && (
        <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-neutral-900/70 px-2 py-1 text-xs font-bold text-white">
          {plot.business.name} · <span className="text-secondary-300">{plot.business.phone_display}</span>
        </span>
      )}
      {old && (
        <input type="range" min={0} max={100} value={split} onChange={(e) => (setSplit(Number(e.target.value)), sendOnce("then_now"))} aria-label={labels.drag}
          aria-valuetext={`${year(old.date)} ${split}%, ${labels.now} ${100 - split}%`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      )}
      {old && (
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-bold shadow" style={{ left: `${split}%` }}>
          ⟷
        </span>
      )}
      {children}
    </div>
  );
}

/** Up to four dated thumbnails, oldest first; tapping one puts it on the left of the compare. */
export function YearStrip({ plot, then, onPick }: { plot: PlotSnapshot; then: number; onPick: (i: number) => void }) {
  const all = plot.imagery.versions;
  const picks = [...new Set([0, Math.round(all.length / 3), Math.round((2 * all.length) / 3), all.length - 1])].filter((i) => i >= 0 && i < all.length);
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {picks.map((i) => (
        <button key={i} type="button" onClick={() => (onPick(i), sendOnce("then_now"))} aria-pressed={i === then} className="shrink-0 text-center">
          <span className={`relative block h-20 w-24 overflow-hidden rounded-lg ${i === then ? "ring-[3px] ring-primary-500" : ""}`}>
            <SatView plot={plot} release={all[i].release} zoom={18} w={96} h={80} />
          </span>
          <span className="mt-1 block text-sm font-bold">{year(all[i].date)}</span>
        </button>
      ))}
    </div>
  );
}
