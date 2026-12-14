/** Spec 0053: the dealer bar's buttons on the society map: WhatsApp the dealer about the society,
 * Save picture, and "+N more" for listings no block of the map matches. */
import { Download, MessageCircle } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { waLink } from "./dealerMap";
import { withBeacon } from "./lazyBeacon";
import type { Dealer } from "./useDealerMap";

interface Props { dealer: Dealer; society: string; t: Translate; onMore: () => void }

const button = "flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2.5 text-sm font-bold";

export default function DealerActions({ dealer, society, t, onMore }: Props) {
  const wa = waLink(dealer.stock.business, t("dmap.waText", { place: society }));
  const more = dealer.layer.more.length;
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => withBeacon((b) => b.send("wa"))} data-testid="dealer-wa" className={`${button} flex-1 bg-secondary-500 text-neutral-900`}>
          <MessageCircle aria-hidden="true" className="h-4 w-4" />{t("dmap.whatsapp")}
        </a>
      )}
      <button type="button" onClick={() => (window.location.hash = "picture")} data-testid="dealer-save" className={`${button} flex-1 border-[1.5px] border-white`}>
        <Download aria-hidden="true" className="h-4 w-4" />{t("dmap.save")}
      </button>
      {more > 0 && (
        <button type="button" onClick={onMore} data-testid="dealer-more" className={`${button} shrink-0 bg-white text-neutral-900`}>{t("dmap.more", { n: more })}</button>
      )}
    </div>
  );
}
