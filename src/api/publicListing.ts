/**
 * Public listing API (spec 0015). Types mirror the backend's OpenAPI schema `PublicListing`
 * (snapshot in docs/openapi/public.json) until the generated client lands. The runtime check
 * lives in publicListingParse.ts; a contract test runs it on a real backend body.
 */
import { API_BASE_URL } from "@/config/site";
import { parsePublicListing } from "./publicListingParse";

export { parsePublicListing } from "./publicListingParse";

export type PropertyType = "plot" | "house" | "flat" | "commercial";
export type SizeUnit = "marla" | "kanal" | "sqft";
/** available: live and confirmed recently; unconfirmed: live but older, never "available"; gone: sold. */
export type Availability = "available" | "unconfirmed" | "gone";
/** Why price is null: not fresh, the business shares it on request, or the listing is gone. */
export type PriceNote = "needs_confirmation" | "on_request" | "gone";

export interface PublicSize {
  value: number;
  unit: SizeUnit;
}

export interface PublicPrice {
  demand_pkr: number;
  max_pkr: number | null;
  display: string;
}

export interface PublicBusiness {
  name: string;
  logo_url: string | null;
  whatsapp_number: string | null;
}

export interface PublicWhatsApp {
  /** https://wa.me/<digits>?text=<url-encoded text>, built by the backend. */
  url: string;
  /** The prefilled message; carries the listing code as "#<code>". */
  text: string;
}

export interface PublicListing {
  slug: string;
  code: string | null;
  title: string;
  property_type: PropertyType | null;
  deal_type: "sale" | "rent" | null;
  size: PublicSize | null;
  block_phase: string | null;
  area: string | null;
  status: "live" | "gone";
  availability: Availability;
  status_label: string;
  price: PublicPrice | null;
  price_note: PriceNote | null;
  /** Contract: always a date-time. Null is tolerated and treated as never confirmed. */
  last_confirmed_at: string | null;
  photos: string[];
  business: PublicBusiness;
  whatsapp: PublicWhatsApp | null;
}

export type ListingFetchError = "not_found" | "offline" | "error";

export class ListingRequestError extends Error {
  readonly kind: ListingFetchError;
  constructor(kind: ListingFetchError) {
    super(kind);
    this.kind = kind;
  }
}

const SLUG_PATTERN = /^[A-Za-z0-9-]{1,64}$/;

export const isValidSlug = (slug: string): boolean => SLUG_PATTERN.test(slug);

export const listingUrl = (slug: string): string =>
  `${API_BASE_URL.replace(/\/+$/, "")}/public/listings/${encodeURIComponent(slug)}`;

/**
 * Fetches one public listing. Throws ListingRequestError with a kind the page can show.
 * `started` is a request the inline script in index.html began before the app loaded.
 */
export async function fetchPublicListing(
  slug: string,
  signal?: AbortSignal,
  started?: Promise<Response> | null,
): Promise<PublicListing> {
  if (!isValidSlug(slug)) throw new ListingRequestError("not_found");
  let response: Response;
  try {
    response = await (started ??
      fetch(listingUrl(slug), { signal, headers: { Accept: "application/json" } }));
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new ListingRequestError("offline");
  }
  if (response.status === 404) throw new ListingRequestError("not_found");
  if (!response.ok) throw new ListingRequestError("error");
  const body: unknown = await response.json().catch(() => null);
  const listing = parsePublicListing(body);
  if (!listing) throw new ListingRequestError("error");
  return listing;
}
