/** Spec 0050: the tapped or searched plot on the whole-society map: number, size and directions,
 * then three closed rows that reuse the plot page's parts: nearby amenities, then and now, and the
 * share pictures (free, "Map by righthand.pk"; the public map has no dealer). */
import { useMemo, useState } from "react";
import { Navigation, Plus, Share2, X } from "lucide-react";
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

/** The sheet's buttons: 48 px tall, same shape; colour alone sets the rank (filled, outlined, tonal). */
const btn = "flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold";

interface Props { picked: Picked; index: MapIndex; mapUrl: string; t: Translate; onShare: () => void; onClose: () => void }

export default function PlotSheet({ picked, index, mapUrl, t, onShare, onClose }: Props) {
  const near = useMemo(() => (picked.ll ? nearest(picked.ll, picked.block ?? "", index) : []), [picked, index]);
  const snap = useMemo(() => snapshotOf(index, mapUrl, picked), [index, mapUrl, picked]);
  const [then, setThen] = useState(0);
  const [open, setOpen] = useState(true);
  const [sharing, setSharing] = useState(false);
  const history = snap && snap.imagery.versions.length > 0;
  return (
    <div className="max-h-[45vh] overflow-y-auto">
      {/* The grab bar folds the sheet down to one line and back, like an iPhone sheet. */}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t(open ? "map.fold" : "map.unfold")}
        data-testid="map-grab" className="-mt-2 flex h-6 w-full items-center justify-center">
        <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-neutral-300" />
      </button>
      {/* One filled button per screen: Directions is what a buyer came for. Share is secondary (outlined).
          The title gets its own line so "Plot C-14" never wraps beside the buttons. */}
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-bold">{t("plot.title", { no: picked.name })}</p>
          {picked.size && <p className="text-xs text-neutral-500">{picked.size}</p>}
        </div>
        <button type="button" onClick={onClose} aria-label={t("map.closePlot")} data-testid="map-close" className="-mt-2 -me-2 grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <div className="flex gap-2 pt-2 sm:max-w-md">
        <a href={picked.go} target="_blank" rel="noopener noreferrer" data-testid="map-directions" className={`${btn} bg-neutral-900 text-white`}>
          <Navigation aria-hidden="true" className="h-4 w-4" />{t("plot.directions")}
        </a>
        {picked.code && (
          <button type="button" data-testid="map-share-link" disabled={sharing}
            onClick={() => { setSharing(true); plotShareLink(index.society.id, picked.code!, API_BASE_URL).then((u) => shareTo(u, t("plot.title", { no: picked.name }))).finally(() => setSharing(false)); }}
            className={`${btn} border-[1.5px] border-neutral-900 bg-white text-neutral-900 disabled:opacity-60`}>
            <Share2 aria-hidden="true" className="h-4 w-4" />{t("map.shareLink")}
          </button>
        )}
      </div>
      {open && (<>
      {picked.ll && <div className="pt-1"><LocationBar to={picked.ll} t={t} dealer={false} /></div>}
      {near.length > 0 && (
        <details data-testid="map-nearby">
          <summary className={sheetRow}>{t("plot.nearby")}</summary>
          <dl className="divide-y divide-neutral-100 text-sm">
            {near.map((m) => (
              <div key={m.key} className="flex justify-between gap-2 py-1.5">
                <dt className="flex items-center gap-1.5"><Dot fill={m.fill} round />{m.name}</dt><dd className="font-bold">{km(m.m)}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      {history && (
        <details data-testid="map-history">
          <summary className={sheetRow}>{t("map.history")}</summary>
          <div className="space-y-2 pb-2">
            <Compare plot={snap} then={then} labels={{ now: t("plot.now"), drag: t("plot.dragLabel"), expand: t("plot.expand"), close: t("plot.close") }} />
            <YearStrip plot={snap} then={then} onPick={setThen} />
          </div>
        </details>
      )}
      {snap && (
        <button type="button" onClick={onShare} data-testid="map-share" className={`${sheetRow} w-full gap-1.5`}>
          <Share2 aria-hidden="true" className="h-4 w-4" />{t("map.share")}
        </button>
      )}
      {/* Specs 0054 and 0055: one dealer button, last and quietest (tonal, below a line). Sign-up sends a
          signed-in dealer straight on, so the same link serves new and existing dealers: both land on the
          portal's new-listing form filled with this plot (nothing is saved until they save). */}
      {picked.code && (
        <div className="mt-1 border-t border-neutral-100 pt-2 sm:max-w-md">
          <a href={dealerAddUrl(picked.code, index.society.id)} data-testid="map-dealer" className={`${btn} w-full bg-neutral-100 text-neutral-800`}>
            <Plus aria-hidden="true" className="h-4 w-4" />{t("map.dealerAdd")}
          </a>
        </div>
      )}
      </>)}
    </div>
  );
}

