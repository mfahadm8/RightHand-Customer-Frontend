import type { Availability, PublicListing, PublicPrice, PublicSize } from "@/api/publicListing";
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";

const CRORE = 10_000_000;
const LAKH = 100_000;

const trim = (n: number): string => String(Number(n.toFixed(2)));

/** One amount the way Pakistani buyers read it: "PKR 1.25 crore", "PKR 45 lakh", "PKR 50,000". */
export function formatPkr(amount: number, t: Translate, locale: string): string {
  const currency = t("price.currency");
  if (amount >= CRORE) return `${currency} ${trim(amount / CRORE)} ${t("price.crore")}`;
  if (amount >= LAKH) return `${currency} ${trim(amount / LAKH)} ${t("price.lakh")}`;
  return `${currency} ${new Intl.NumberFormat(locale).format(amount)}`;
}

/** "28 Nov 2026", or null when the date is missing or unreadable. */
export function formatConfirmedDate(iso: string | null, locale: string): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/**
 * What the page may claim. The backend decides (`availability`); the page only ever makes it
 * weaker: "available" without a readable confirmation date is shown as "unconfirmed".
 */
export function shownAvailability(
  listing: Pick<PublicListing, "availability" | "status" | "last_confirmed_at">,
): Availability {
  if (listing.status === "gone" || listing.availability === "gone") return "gone";
  if (listing.availability === "available" && formatConfirmedDate(listing.last_confirmed_at, "en") === null) {
    return "unconfirmed";
  }
  return listing.availability;
}

/** The demand (or a range), only for an available listing; otherwise why there is no amount. */
export function formatPrice(
  listing: Pick<PublicListing, "price" | "price_note" | "availability" | "status" | "last_confirmed_at">,
  t: Translate,
  locale: string,
): string {
  const price: PublicPrice | null = listing.price;
  if (!price || shownAvailability(listing) !== "available") {
    return listing.price_note === "on_request" ? t("listing.priceOnRequest") : t("listing.priceToConfirm");
  }
  const min = formatPkr(price.demand_pkr, t, locale);
  if (price.max_pkr === null || price.max_pkr <= price.demand_pkr) return min;
  return t("listing.priceRange", { min, max: formatPkr(price.max_pkr, t, locale) });
}

const UNIT_KEYS: Record<PublicSize["unit"], StringKey> = {
  marla: "unit.marla",
  kanal: "unit.kanal",
  sqft: "unit.sqft",
};

export const formatSize = (size: PublicSize | null, t: Translate): string | null =>
  size ? `${trim(size.value)} ${t(UNIT_KEYS[size.unit])}` : null;

const TYPE_KEYS: Record<NonNullable<PublicListing["property_type"]>, StringKey> = {
  plot: "type.plot",
  house: "type.house",
  flat: "type.flat",
  commercial: "type.commercial",
};

export const formatPropertyType = (type: PublicListing["property_type"], t: Translate): string | null =>
  type ? t(TYPE_KEYS[type]) : null;

export const formatDeal = (deal: PublicListing["deal_type"], t: Translate): string | null =>
  deal ? t(deal === "sale" ? "deal.sale" : "deal.rent") : null;

export const formatLocation = (listing: Pick<PublicListing, "block_phase" | "area">): string | null =>
  [listing.block_phase, listing.area]
    .filter((part): part is string => !!part && part.trim() !== "")
    .join(", ") || null;

const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** True when `text` carries the code as the agent's "#<code>" token (so "#1" is not found in "#12"). */
export function hasCodeToken(text: string, code: string): boolean {
  return new RegExp(`#${escapeRegExp(code)}(?![A-Za-z0-9])`).test(text);
}

/** Prefilled WhatsApp text that always names the listing as "#<code>" when it has a code. */
export function whatsappText(text: string, code: string | null): string {
  const trimmed = text.trim();
  if (!code || hasCodeToken(trimmed, code)) return trimmed;
  return `${trimmed} (#${code})`.trim();
}

const WA_ME = /^https:\/\/wa\.me\/(\d{8,15})(?:[?#]|$)/;

/**
 * The wa.me link to the business. The number comes from the backend's `whatsapp.url`; the text
 * is the backend's, with the code token added if it is ever missing. Null when there is no link.
 */
export function whatsappHref(listing: Pick<PublicListing, "code" | "whatsapp">): string | null {
  const match = listing.whatsapp ? WA_ME.exec(listing.whatsapp.url) : null;
  if (!listing.whatsapp || !match) return null;
  const text = whatsappText(listing.whatsapp.text, listing.code);
  return `https://wa.me/${match[1]}?text=${encodeURIComponent(text)}`;
}

/** Only http(s) image URLs reach an <img>. */
export const isImageUrl = (url: string | null): url is string => !!url && /^https?:\/\//i.test(url);
