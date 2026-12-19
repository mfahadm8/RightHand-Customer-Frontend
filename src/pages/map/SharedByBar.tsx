/** Backend spec 0067: a Gold dealer's shared plot link on the map. The same dealer bar as the plot page and
 * the dealer's own map (logo, name, tap to call), with one WhatsApp button under it, styled as the dealer
 * map's. Its own chunk: only such a link loads it. */
import type { Translate } from "@/i18n/i18n";
import DealerBar from "@/pages/plot/DealerBar";
import { MessageCircleIcon } from "./dealer/icons";
import type { SharedBy } from "./sharedBy";

const button = "flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2.5 text-sm font-bold";

interface Props { by: SharedBy; society: string; t: Translate }

export default function SharedByBar({ by, society, t }: Props) {
  return (
    <DealerBar business={by.business} society={society} t={t}>
      <div className="mt-2 flex">
        <a href={by.tap} target="_blank" rel="noopener noreferrer" data-testid="shared-by-wa" className={`${button} flex-1 bg-secondary-500 text-neutral-900`}>
          <MessageCircleIcon />{t("dmap.whatsapp")}
        </a>
      </div>
    </DealerBar>
  );
}
