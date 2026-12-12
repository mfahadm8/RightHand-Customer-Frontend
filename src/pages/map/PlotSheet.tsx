/** Spec 0050: the tapped or searched plot on the whole-society map: number, size and directions,
 * then three closed rows that reuse the plot page's parts: nearby amenities, then and now, and the
 * share pictures (free, "Map by righthand.pk"; the public map has no dealer). */
import { useMemo, useState } from "react";
import { Navigation, Share2 } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { Picked } from "@/pages/plot/MapCanvas";
import { Compare, YearStrip } from "@/pages/plot/Satellite";
import { km, KIND_COLOURS, type MapIndex } from "@/pages/plot/societyMap";
import { nearest, sheetRow, snapshotOf } from "./societyIndex";



export const Dot = ({ fill = "#262626", round = false }: { fill?: string; round?: boolean }) => (
  <span aria-hidden="true" className={`inline-block h-3 w-3 shrink-0 border border-neutral-300 ${round ? "rounded-full" : "rounded-sm"}`} style={{ background: fill }} />
);

interface Props { picked: Picked; index: MapIndex; mapUrl: string; t: Translate; onShare: () => void }

export default function PlotSheet({ picked, index, mapUrl, t, onShare }: Props) {
  const near = useMemo(() => (picked.ll ? nearest(picked.ll, index.landmarks) : []), [picked, index]);
  const snap = useMemo(() => snapshotOf(index, mapUrl, picked), [index, mapUrl, picked]);
  const [then, setThen] = useState(0);
  const history = snap && snap.imagery.versions.length > 0;
  return (
    <div className="max-h-[60vh] overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-bold">{t("plot.title", { no: picked.name })}</p>
          {picked.size && <p className="text-xs text-neutral-500">{picked.size}</p>}
        </div>
        <a href={picked.go} target="_blank" rel="noopener noreferrer" data-testid="map-directions"
          className="flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl border-[1.5px] border-neutral-900 px-3 text-sm font-bold">
          <Navigation aria-hidden="true" className="h-4 w-4" />{t("plot.directions")}
        </a>
      </div>
      {near.length > 0 && (
        <details data-testid="map-nearby">
          <summary className={sheetRow}>{t("plot.nearby")}</summary>
          <dl className="divide-y divide-neutral-100 text-sm">
            {near.map((m) => (
              <div key={m.kind} className="flex justify-between gap-2 py-1.5">
                <dt className="flex items-center gap-1.5"><Dot fill={KIND_COLOURS[m.kind]} round />{m.name}</dt><dd className="font-bold">{km(m.m)}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      {history && (
        <details data-testid="map-history">
          <summary className={sheetRow}>{t("map.history")}</summary>
          <div className="space-y-2 pb-2">
            <Compare plot={snap} then={then} labels={{ now: t("plot.now"), drag: t("plot.dragLabel") }} />
            <YearStrip plot={snap} then={then} onPick={setThen} />
          </div>
        </details>
      )}
      {snap && (
        <button type="button" onClick={onShare} data-testid="map-share" className={`${sheetRow} w-full gap-1.5`}>
          <Share2 aria-hidden="true" className="h-4 w-4" />{t("map.share")}
        </button>
      )}
    </div>
  );
}

