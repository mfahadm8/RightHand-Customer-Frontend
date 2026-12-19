/** Spec 0064: Share on the map, in one pop-up: the plot's link with Copy, the phone's share sheet, and the
 * Status and Facebook pictures as previews that share on a tap. Signed in, the link is the dealer's own
 * (backend spec 0062, listed in Plots I shared); otherwise the plot's plain page. Loaded on the first Share. */
import { useEffect, useState } from "react";
import { Copy, Share2 } from "lucide-react";
import { Modal } from "@/components/shared/Modal";
import type { Translate } from "@/i18n/i18n";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import { usePictures, type Picture } from "@/pages/plot/make/pictures";
import { shareTo } from "./plotShare";
import { shareLink } from "./shareLink";

/** A grey placeholder that breathes while loading (still when the phone asks for less motion). */
const bone = "rounded-lg bg-neutral-200 motion-safe:animate-pulse";
const tile = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold";

interface Props { plot: PlotSnapshot; name: string; society: string; t: Translate; locale: string; onClose: () => void }

export default function ShareModal({ plot, name, society, t, locale, onClose }: Props) {
  const title = t("plot.title", { no: name });
  const [link, setLink] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    void shareLink(society, plot.code).then((u) => live && setLink(u));
    return () => { live = false; };
  }, [society, plot.code]);
  const { state, retry } = usePictures(plot, t, locale, true);
  const copy = () => link && navigator.clipboard?.writeText(link).then(() => setCopied(true), () => setCopied(false));
  return (
    <Modal isOpen onClose={onClose} title={t("map.shareTitle", { no: name })} size="sm">
      <div className="space-y-3" data-testid="share-modal">
        <div className="flex items-center gap-2 rounded-xl bg-neutral-50 ps-3">
          {link ? <p data-testid="share-link" className="min-w-0 flex-1 truncate text-sm">{link}</p>
            : <p role="status" aria-label={t("map.linkLoading")} data-testid="share-link-loading" className="flex min-w-0 flex-1"><span className={`h-4 w-4/5 ${bone}`} /></p>}
          <button type="button" onClick={copy} disabled={!link} data-testid="share-copy" className={`${tile} shrink-0 bg-white disabled:opacity-50`}>
            <Copy aria-hidden="true" className="h-4 w-4" />{t(copied ? "map.copied" : "map.copy")}
          </button>
        </div>
        {copied === false && link && <p role="alert" className="break-all text-xs">{link}</p>}
        <button type="button" disabled={!link} onClick={() => link && shareTo(link, title)} data-testid="share-send" className={`${tile} w-full bg-neutral-900 text-white disabled:opacity-50`}>
          <Share2 aria-hidden="true" className="h-5 w-5" />{t("map.shareSend")}
        </button>
        <p className="text-sm font-bold">{t("map.pictures")}</p>
        {state.kind === "loading" && (
          <ul role="status" aria-label={t("plot.make.loading")} data-testid="pictures-loading" className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => <li key={i} className="space-y-1"><div className={`aspect-square w-full ${bone}`} /><div className={`mx-auto h-3 w-2/3 ${bone}`} /></li>)}
          </ul>
        )}
        {state.kind === "failed" && (
          <p className="flex items-center gap-2 text-xs text-neutral-500">{t("plot.make.failed")}
            <button type="button" onClick={retry} className="min-h-11 font-bold text-neutral-900 underline">{t("plot.make.retry")}</button>
          </p>
        )}
        {state.kind === "unavailable" && <p className="text-xs text-neutral-500">{t("plot.make.unavailable")}</p>}
        {state.kind === "ready" && (
          <ul data-clarity-mask="true" className="grid grid-cols-3 gap-2">
            {state.pictures.map((p) => <PictureTile key={p.size} picture={p} t={t} />)}
          </ul>
        )}
      </div>
    </Modal>
  );
}

/** A preview: shares the picture where the phone can, else downloads it. */
function PictureTile({ picture, t }: { picture: Picture; t: Translate }) {
  const files = [picture.file];
  const label = t(`plot.make.size.${picture.size}`);
  const canShare = !!navigator.canShare?.({ files });
  const img = <img src={picture.url} alt={label} className="aspect-square w-full rounded-lg border border-neutral-100 object-cover" />;
  return (
    <li className="space-y-1 text-center text-xs font-semibold">
      {canShare
        ? <button type="button" aria-label={label} onClick={() => void navigator.share({ files }).catch(() => {})} className="block w-full">{img}</button>
        : <a href={picture.url} download={picture.file.name} aria-label={label} className="block">{img}</a>}
      <span>{label}</span>
    </li>
  );
}
