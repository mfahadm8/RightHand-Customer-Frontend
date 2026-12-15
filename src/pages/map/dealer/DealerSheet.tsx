/** Spec 0053: the dealer's listings for a tapped stamp (its block), a tapped pin (one plot) or the
 * "+N more" chip (cards no block of the map matches): size, demand or "call for price", confirmed
 * date and a WhatsApp button each. */
import { MessageCircle, X } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { MyPlot } from "@/pages/dealer/myPlots";
import { isStale } from "@/pages/dealer/myPlots";
import LocationBar from "@/pages/plot/LocationBar";
import { send } from "@/tracking/beacon";
import { placeName, priceText, waLink } from "./dealerMap";
import type { Dealer } from "./useDealerMap";

export type Open = { kind: "block"; b: string } | { kind: "pin"; code: string } | { kind: "more" };
interface Props { open: Open; dealer: Dealer; society: string; t: Translate; locale: string; onClose: () => void }

const wa = "flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-bold";

function Card({ card, d, t, locale }: { card: MyPlot; d: string; t: Translate; locale: string }) {
  const stale = isStale(card.confirmed);
  const day = new Date(`${card.confirmed}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "short" });
  return (
    <li className="flex items-center gap-2 py-2" data-testid="dealer-card">
      <div className="min-w-0 flex-1">
        <p className="font-bold">{priceText(card, t, locale)}</p>
        <p className="text-xs text-neutral-500">{card.block}</p>
        <p className={`text-xs ${stale ? "font-bold text-primary-700" : "text-secondary-700"}`}>{stale ? t("mine.stale") : t("mine.confirmed", { date: day })}</p>
      </div>
      <a href={card.wa} target="_blank" rel="noopener noreferrer" onClick={() => send("wa", { p: card.code, d })} className={`${wa} border-[1.5px] border-neutral-900`}>
        <MessageCircle aria-hidden="true" className="h-4 w-4" />{t("mine.ask")}
      </a>
    </li>
  );
}

export default function DealerSheet({ open, dealer, society, t, locale, onClose }: Props) {
  const { layer, stock } = dealer;
  const pin = open.kind === "pin" ? layer.pins.find((p) => p.card.code === open.code) : undefined;
  const stamp = open.kind === "block" ? layer.stamps.find((s) => s.b === open.b) : undefined;
  const cards = pin ? [pin.card] : stamp ? stamp.cards : open.kind === "more" ? layer.more : [];
  const place = pin ? placeName(pin.b) : stamp ? placeName(stamp.b) : society;
  const title = pin ? t("plot.title", { no: `${pin.b}-${pin.n}` }) : stamp ? t("dmap.blockTitle", { place, n: cards.length }) : t("dmap.moreTitle", { society });
  const ask = waLink(stock.business, t("dmap.waText", { place }));
  return (
    <div className="max-h-[45vh] overflow-y-auto" data-testid="dealer-sheet">
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 font-bold">{title}</p>
        <button type="button" onClick={onClose} aria-label={t("dmap.close")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      {ask && !pin && (
        <a href={ask} target="_blank" rel="noopener noreferrer" onClick={() => send("wa", { d: dealer.handle })} data-testid="dealer-ask-place" className={`${wa} justify-center bg-secondary-500 text-neutral-900`}>
          <MessageCircle aria-hidden="true" className="h-4 w-4" />{t("dmap.askPlace", { place })}
        </a>
      )}
      {pin && <div className="pt-1"><LocationBar to={pin.ll} t={t} dealer /></div>}
      {cards.length ? <ul className="divide-y divide-neutral-100">{cards.map((c) => <Card key={c.code} card={c} d={dealer.handle} t={t} locale={locale} />)}</ul>
        : <p className="py-2 text-sm text-neutral-600">{t("dmap.blockEmpty")}</p>}
    </div>
  );
}
