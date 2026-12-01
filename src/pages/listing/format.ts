import type { ListingPrice, ListingSize, PublicListing } from "@/api/publicListing";
import type { Translate } from "@/i18n/i18n";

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

/** Demand price, a range when max is set, or "Price on request" when there is no price. */
export function formatPrice(price: ListingPrice | null, t: Translate, locale: string): string {
  if (!price) return t("listing.priceOnRequest");
  const min = formatPkr(price.demand_pkr, t, locale);
  if (price.max_pkr === null || price.max_pkr <= price.demand_pkr) return min;
  return t("listing.priceRange", { min, max: formatPkr(price.max_pkr, t, locale) });
}

export const formatSize = (size: ListingSize | null): string | null =>
  size ? `${trim(size.value)} ${size.unit}` : null;

export const formatLocation = (listing: Pick<PublicListing, "block" | "area">): string | null =>
  [listing.block, listing.area].filter((part): part is string => !!part && part.trim() !== "").join(", ") ||
  null;

/** "28 Nov 2026", or null when the date is missing or unreadable. */
export function formatConfirmedDate(iso: string | null, locale: string): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/** Prefilled WhatsApp text that always names the listing code. */
export function whatsappText(listing: Pick<PublicListing, "code" | "whatsapp_text">): string {
  const text = listing.whatsapp_text.trim();
  return text.includes(listing.code) ? text : `${text} (${listing.code})`.trim();
}

/** wa.me link to the dealer's number (digits only) with the prefilled text; null when no usable number. */
export function whatsappHref(listing: Pick<PublicListing, "code" | "whatsapp_text" | "dealer">): string | null {
  const digits = listing.dealer.whatsapp.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappText(listing))}`;
}
