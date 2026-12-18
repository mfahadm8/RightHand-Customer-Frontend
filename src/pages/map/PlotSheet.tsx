/** Spec 0050: the tapped or searched plot on the whole-society map: number and size, then four equal
 * buttons (Directions; Share: the link or the pictures; nearby amenities; then and now) whose panels
 * reuse the plot page's parts, then "See how far" and the dealer sign-up. */
import { useMemo, useState } from "react";
import { History, Image as ImageIcon, Link2, MapPinned, Navigation, Plus, Share2, X, type LucideIcon } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { Picked } from "@/pages/plot/MapCanvas";
import { Compare, YearStrip } from "@/pages/plot/Satellite";
import { km, type MapIndex } from "@/pages/plot/societyMap";
import LocationBar from "@/pages/plot/LocationBar";
import { API_BASE_URL, dealerAddUrl } from "@/config/site";
import Dot from "./Dot";
import { nearest } from "./nearest";
import { plotShareLink, shareTo } from "./plotShare";
import { sheetRow, snapshotOf } from "./societyIndex";
import { useSheetDrag } from "./useSheetDrag";

/** The sheet's buttons: 48 px tall, same shape; colour alone sets the rank (filled, outlined, tonal). */
const btn = "flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold";
/** The four main buttons: equal width, icon over a short label. */
const tile = "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-center text-xs font-bold leading-tight";
type Panel = "share" | "nearby" | "history";

interface Props { picked: Picked; index: MapIndex; mapUrl: string; t: Translate; onShare: () => void; onClose: () => void }

export default function PlotSheet({ picked, index, mapUrl, t, onShare, onClose }: Props) {
  const near = useMemo(() => (picked.ll ? nearest(picked.ll, picked.block ?? "", index) : []), [picked, index]);
  const snap = useMemo(() => snapshotOf(index, mapUrl, picked), [index, mapUrl, picked]);
  const [then, setThen] = useState(0);
  // Folded = title and the four buttons only. Opening a button's panel unfolds the sheet.
  const [open, setOpen] = useState(true);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [sharing, setSharing] = useState(false);
  const fold = (o: boolean) => {
    setOpen(o);
    if (!o) setPanel(null);
  };
  const drag = useSheetDrag(open, fold, onClose);
  const history = snap && snap.imagery.versions.length > 0;
  const toggle = (p: Panel) => { setOpen(true); setPanel(panel === p ? null : p); };
  const sendLink = () => {
    setSharing(true);
    plotShareLink(index.society.id, picked.code!, API_BASE_URL).then((u) => shareTo(u, t("plot.title", { no: picked.name }))).finally(() => setSharing(false));
  };
  /** A secondary button: same shape as Directions, outlined; pressed while its panel is open. */
  const tab = (p: Panel, Icon: LucideIcon, label: string) => (
    <button type="button" data-testid={`map-tab-${p}`} aria-expanded={panel === p} onClick={() => toggle(p)}
      className={`${tile} border-[1.5px] border-neutral-900 ${panel === p ? "bg-neutral-100" : "bg-white"}`}>
      <Icon aria-hidden="true" className="h-5 w-5" />{label}
    </button>
  );
  return (
    <div className="max-h-[45vh] overflow-y-auto" data-testid="plot-sheet"
      style={drag.offset ? { transform: `translateY(${drag.offset}px)` } : undefined}>
      {/* The handle: drag it, or tap it to fold and unfold, like a phone's bottom sheet. touch-none keeps the
          page from scrolling while the finger drags. */}
      <button type="button" {...drag.handlers} onClick={() => !drag.wasDrag() && drag.set(!open)} aria-expanded={open}
        aria-label={t(open ? "map.fold" : "map.unfold")} data-testid="map-grab"
        className="-mt-2 flex h-8 w-full touch-none cursor-grab items-center justify-center active:cursor-grabbing">
        <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-neutral-300" />
      </button>
      <div className="-mt-1 flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-bold">{t("plot.title", { no: picked.name })}</p>
          {picked.size && <p className="text-xs text-neutral-500">{picked.size}</p>}
        </div>
        <button type="button" onClick={onClose} aria-label={t("map.closePlot")} data-testid="map-close" className="-mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      {/* Four equal buttons in one row. Directions is the one filled button (what a buyer came for);
          Share, Amenities, and Then and now are outlined and open their panel below. */}
      <div className="grid grid-cols-4 gap-2 pt-2 sm:max-w-md">
        <a href={picked.go} target="_blank" rel="noopener noreferrer" data-testid="map-directions" className={`${tile} bg-neutral-900 text-white`}>
          <Navigation aria-hidden="true" className="h-5 w-5" />{t("plot.directions")}
        </a>
        {(picked.code || snap) && tab("share", Share2, t("map.shareLink"))}
        {near.length > 0 && tab("nearby", MapPinned, t("map.amenities"))}
        {history && tab("history", History, t("map.history"))}
      </div>
      {panel === "share" && (
        <div data-testid="map-share-panel" className="divide-y divide-neutral-100 sm:max-w-md">
          {picked.code && (
            <button type="button" data-testid="map-share-link" disabled={sharing} onClick={sendLink} className={`${sheetRow} w-full gap-2 disabled:opacity-60`}>
              <Link2 aria-hidden="true" className="h-4 w-4" />{t("map.sendLink")}
            </button>
          )}
          {snap && (
            <button type="button" onClick={onShare} data-testid="map-share" className={`${sheetRow} w-full gap-2`}>
              <ImageIcon aria-hidden="true" className="h-4 w-4" />{t("map.share")}
            </button>
          )}
        </div>
      )}
      {panel === "nearby" && (
        // Nearest first, as tiles: the place's colour, its name, and how far, readable at a glance.
        <ul data-testid="map-nearby" data-clarity-mask="true" className="grid grid-cols-2 gap-2 pt-2 text-sm sm:max-w-md">
          {near.map((m) => (
            <li key={m.key} className="rounded-xl bg-neutral-50 px-3 py-2">
              <p className="flex items-center gap-1.5 truncate"><Dot fill={m.fill} round /><span className="truncate">{m.name}</span></p>
              <p className="font-bold">{km(m.m)}</p>
            </li>
          ))}
        </ul>
      )}
      {panel === "history" && history && (
        <div data-testid="map-history" className="space-y-2 pt-2 pb-2">
          <Compare plot={snap} then={then} labels={{ now: t("plot.now"), drag: t("plot.dragLabel"), expand: t("plot.expand"), close: t("plot.close") }} />
          <YearStrip plot={snap} then={then} onPick={setThen} />
        </div>
      )}
      {open && (<>
      {picked.ll && <div className="pt-2"><LocationBar to={picked.ll} t={t} dealer={false} /></div>}
      {/* Specs 0054 and 0055: one dealer button, last, below a line, with a light sweeping across it (Fahad,
          2026-12-18). Sign-up sends a signed-in dealer straight on, so the same link serves new and existing
          dealers: the portal saves this plot to their stock at once (backend spec 0061). */}
      {picked.code && (
        <div className="mt-2 border-t border-neutral-100 pt-2 sm:max-w-md">
          <a href={dealerAddUrl(picked.code, index.society.id)} data-testid="map-dealer" className={`${btn} dealer-cta w-full bg-secondary-100 text-neutral-900 hover:bg-secondary-300`}>
            <Plus aria-hidden="true" className="h-4 w-4" />{t("map.dealerAdd")}
          </a>
        </div>
      )}
      </>)}
    </div>
  );
}
