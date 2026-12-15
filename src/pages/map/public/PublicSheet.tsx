/** Spec 0054: a tapped public pin: every dealer listing that plot, with demand or "call for price",
 * the confirmed date and a WhatsApp button ("Hi, I'm interested in plot <plot>"). */
import { MessageCircle, X } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { send } from "@/tracking/beaconCore";
import { priceText } from "../dealer/dealerMap";
import type { Open } from "../dealer/DealerSheet";
import { whatsappText } from "../../listing/format";
import { askLink } from "./publicPins";
import type { PublicPin } from "./usePublicMap";

interface Props { open: Open; pins: PublicPin[]; t: Translate; locale: string; onClose: () => void }

export default function PublicSheet({ open, pins, t, locale, onClose }: Props) {
  const pin = pins.find((p) => open.kind === "pin" && p.plot === open.code);
  if (!pin) return null;
  const ask = t("pmap.waText", { plot: pin.plot });
  return (
    <div className="max-h-[45vh] overflow-y-auto" data-testid="public-sheet">
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 font-bold">{t("plot.title", { no: `${pin.b}-${pin.n}` })}</p>
        <button type="button" onClick={onClose} aria-label={t("dmap.close")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <ul className="divide-y divide-neutral-100">
        {pin.offers.map(({ handle, name, wa, card }, i) => (
          <li key={`${handle}-${i}`} className="flex items-center gap-2 py-2" data-testid="public-offer">
            <div className="min-w-0 flex-1">
              <p className="font-bold">{name}</p>
              <p className="text-sm">{priceText(card, t, locale)}</p>
              <p className="text-xs text-secondary-700">
                {t("mine.confirmed", { date: new Date(`${card.confirmed}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "short" }) })}
              </p>
            </div>
            <a href={askLink(wa, card.code === pin.plot ? ask : whatsappText(ask, card.code))} target="_blank" rel="noopener noreferrer" onClick={() => send("wa", { d: handle, p2: pin.plot })}
              className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-secondary-500 px-3 text-sm font-bold text-neutral-900">
              <MessageCircle aria-hidden="true" className="h-4 w-4" />{t("dmap.whatsapp")}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
