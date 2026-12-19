/** Spec 0036: make mode (`…/#make`), loaded only when a dealer opens it. Draws the three share
 * pictures on the phone from the snapshot and the society's public map tiles, then shares them
 * (Web Share with files) or saves them (download), each with a QR code to this plot. Nothing is uploaded or stored. */
import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { PlotSnapshot } from "../plotData";
import { countMade, NUDGE_AFTER } from "./nudge";
import { usePictures } from "./pictures";

export default function MakeImages({ plot, t, locale, back = t("plot.make.back"), signup, onMap }: { plot: PlotSnapshot; t: Translate; locale: string; back?: string; signup?: string; onMap?: boolean }) {
  const { state, retry } = usePictures(plot, t, locale, onMap);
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
          <button type="button" className={`${button} border-[1.5px] border-neutral-900 bg-white`} onClick={retry}>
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
