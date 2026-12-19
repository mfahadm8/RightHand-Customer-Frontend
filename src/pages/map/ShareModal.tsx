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

const tile = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold";

interface Props { plot: PlotSnapshot; society: string; t: Translate; locale: string; onClose: () => void }

export default function ShareModal({ plot, society, t, locale, onClose }: Props) {
  const title = t("plot.title", { no: plot.plot_no || plot.code });
  const [link, setLink] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    void shareLink(society, plot.code).then((u) => live && setLink(u));
    return () => { live = false; };
  }, [society, plot.code]);
  const { state } = usePictures(plot, t, locale, true);
  const copy = () => link && navigator.clipboard?.writeText(link).then(() => setCopied(true), () => setCopied(false));
  return (
    <Modal isOpen onClose={onClose} title={t("map.shareTitle", { no: plot.plot_no || plot.code })} size="sm">
      <div className="space-y-3" data-testid="share-modal">
        <div className="flex items-center gap-2 rounded-xl bg-neutral-50 ps-3">
          <p data-testid="share-link" className="min-w-0 flex-1 truncate text-sm">{link ?? t("map.linkLoading")}</p>
          <button type="button" onClick={copy} disabled={!link} data-testid="share-copy" className={`${tile} shrink-0 bg-white disabled:opacity-50`}>
            <Copy aria-hidden="true" className="h-4 w-4" />{t(copied ? "map.copied" : "map.copy")}
          </button>
        </div>
        {copied === false && link && <p role="alert" className="break-all text-xs">{link}</p>}
        <button type="button" disabled={!link} onClick={() => link && shareTo(link, title)} data-testid="share-send" className={`${tile} w-full bg-neutral-900 text-white disabled:opacity-50`}>
          <Share2 aria-hidden="true" className="h-5 w-5" />{t("map.shareSend")}
        </button>
        <p className="text-sm font-bold">{t("map.pictures")}</p>
        {state.kind === "loading" && <p role="status" className="text-xs text-neutral-500">{t("plot.make.loading")}</p>}
        {(state.kind === "failed" || state.kind === "unavailable") && <p className="text-xs text-neutral-500">{t("plot.make.unavailable")}</p>}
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
