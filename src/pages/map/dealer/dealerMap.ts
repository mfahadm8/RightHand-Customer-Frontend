/** Spec 0053: a Gold dealer's layer on the society map, worked out from `map.json` and the
 * dealer's `stock.json`. Pure functions, no fetching and no Leaflet, so every rule is tested. */
import type { Translate } from "@/i18n/i18n";
import { formatPkr } from "@/pages/listing/format";
import { isStale, type MyPlot, type MyPlots } from "@/pages/dealer/myPlots";
import { centroid, type MapIndex } from "@/pages/plot/societyMap";
import { isCode } from "@/tracking/beacon";
import type { Hit } from "../societyIndex";

export type Business = MyPlots["business"];
/** One per official block outline, at its centre; `cards` are the block's listings, `extra` those without a pin. */
export interface Stamp { b: string; ll: [number, number]; cards: MyPlot[]; extra: number }
export interface Pin { card: MyPlot; ll: [number, number]; b: string; n: string }
export interface Layer { stamps: Stamp[]; pins: Pin[]; more: MyPlot[] }

/** What the Leaflet layer draws: texts already translated, taps handed back by key. */
export interface DealerMarks {
  name: string;
  phone: string;
  stamps: { key: string; ll: [number, number]; more: number; label: string }[];
  pins: { key: string; ll: [number, number]; text: string }[];
  onStamp: (key: string) => void;
  onPin: (key: string) => void;
}

/** "C Block", "Block C" and "C" are one block; so are "Executive Block" and "EXECUTIVE". */
export const blockKey = (name: string) => name.toLowerCase().replace(/\bblock\b/g, " ").replace(/[^a-z0-9]+/g, " ").trim();

/** The listings on this society's map, the dealer's plotted cards found through the search files. */
export function layout(outlines: MapIndex["outlines"], cards: MyPlot[], hits: ReadonlyMap<string, Hit>, society: string): Layer {
  const mine = cards.filter((c) => c.society === society);
  const pins: Pin[] = [], loose: MyPlot[] = [];
  for (const card of mine) {
    const hit = card.plot ? hits.get(card.plot) : undefined;
    if (hit) pins.push({ card, ll: hit.ll, b: hit.b, n: hit.n });
    else loose.push(card);
  }
  const blockOf = (c: MyPlot) => blockKey(pins.find((p) => p.card === c)?.b ?? c.block);
  const stamps = outlines.filter((o) => o.hull.length >= 3).map((o): Stamp => {
    const [lng, lat] = centroid(o.hull).at, key = blockKey(o.b);
    return { b: o.b, ll: [lat, lng], cards: mine.filter((c) => blockOf(c) === key), extra: loose.filter((c) => blockOf(c) === key).length };
  });
  const known = new Set(stamps.map((s) => blockKey(s.b)));
  return { stamps, pins, more: loose.filter((c) => !known.has(blockOf(c))) };
}

/** The demand a buyer may see: only while the backend sent one and the listing is not stale. */
export const shownDemand = (card: MyPlot, now = Date.now()) => (card.demand && !isStale(card.confirmed, now) ? card.demand : null);

/** "1.25 crore", "45 lakh": the way dealers write demand on a plan. */
export function lakhCrore(amount: number, t: Translate, locale: string) {
  const short = (n: number, unit: string) => `${Number(n.toFixed(2))} ${unit}`;
  if (amount >= 10_000_000) return short(amount / 10_000_000, t("price.crore"));
  if (amount >= 100_000) return short(amount / 100_000, t("price.lakh"));
  return formatPkr(amount, t, locale);
}

/** "10 marla · 1.2 crore" or "10 marla · call for price". */
export function priceText(card: MyPlot, t: Translate, locale: string, now = Date.now()) {
  const d = shownDemand(card, now);
  return `${card.size} · ${d ? lakhCrore(d, t, locale) : t("dmap.callForPrice")}`;
}

/** "Block C", "Executive Block", "Hill View Estate": the stamp's place name. */
export const placeName = (b: string) => (b.length <= 2 ? `Block ${b}` : /\s/.test(b) ? b : `${b.charAt(0).toUpperCase()}${b.slice(1).toLowerCase()} Block`);

/** The business number with a message naming the place; null when the number is not a wa.me link. */
export function waLink(business: Business, text: string) {
  const url = business.whatsapp_url;
  if (!/^https:\/\/wa\.me\/\d+$/.test(url)) return null;
  return `${url}?text=${encodeURIComponent(text)}`;
}

/** The picture's QR target: this dealer map with `s=qr`, and the page's own `r` when it has a valid one. */
export function qrUrl(href: string) {
  const at = new URL(href), r = at.searchParams.get("r") ?? "";
  const q = new URLSearchParams({ s: "qr" });
  if (isCode(r)) q.set("r", r);
  return `${at.origin}${at.pathname.replace(/\/$/, "")}?${q}`;
}
