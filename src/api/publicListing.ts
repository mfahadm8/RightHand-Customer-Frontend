/**
 * Public listing API: the one place the response shape lives (spec 0015).
 * Hand-written until the OpenAPI client is generated; the runtime check keeps
 * a changed or broken response from rendering wrong facts.
 */
import { API_BASE_URL } from "@/config/site";

export interface ListingSize {
  value: number;
  unit: string;
}

export interface ListingPrice {
  demand_pkr: number;
  max_pkr: number | null;
}

export interface ListingPhoto {
  url: string;
  alt: string;
}

export interface ListingDealer {
  name: string;
  logo_url: string | null;
  whatsapp: string;
}

export interface PublicListing {
  slug: string;
  code: string;
  title: string;
  property_type: string;
  size: ListingSize | null;
  block: string | null;
  area: string | null;
  status: "live" | "gone";
  price: ListingPrice | null;
  last_confirmed_at: string | null;
  photos: ListingPhoto[];
  dealer: ListingDealer;
  whatsapp_text: string;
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

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const strOrNull = (v: unknown): v is string | null => v === null || isStr(v);

const parseSize = (v: unknown): ListingSize | null | undefined => {
  if (v === null) return null;
  if (isObj(v) && isNum(v.value) && isStr(v.unit)) return { value: v.value, unit: v.unit };
  return undefined;
};

const parsePrice = (v: unknown): ListingPrice | null | undefined => {
  if (v === null) return null;
  if (!isObj(v) || !isNum(v.demand_pkr)) return undefined;
  const max = v.max_pkr ?? null;
  if (max !== null && !isNum(max)) return undefined;
  return { demand_pkr: v.demand_pkr, max_pkr: max };
};

const parsePhotos = (v: unknown): ListingPhoto[] | undefined => {
  if (!Array.isArray(v)) return undefined;
  const photos = v.filter((p): p is ListingPhoto => isObj(p) && isStr(p.url) && isStr(p.alt));
  return photos.length === v.length ? photos.map(({ url, alt }) => ({ url, alt })) : undefined;
};

const parseDealer = (v: unknown): ListingDealer | undefined => {
  if (!isObj(v) || !isStr(v.name) || !isStr(v.whatsapp) || !strOrNull(v.logo_url ?? null)) {
    return undefined;
  }
  return { name: v.name, logo_url: (v.logo_url as string | null) ?? null, whatsapp: v.whatsapp };
};

/** Returns the listing, or null when the body does not match the contract. */
export function parsePublicListing(body: unknown): PublicListing | null {
  if (!isObj(body)) return null;
  const size = parseSize(body.size ?? null);
  const price = parsePrice(body.price ?? null);
  const photos = parsePhotos(body.photos);
  const dealer = parseDealer(body.dealer);
  const status = body.status;
  const ok =
    isStr(body.slug) && isStr(body.code) && isStr(body.title) && isStr(body.property_type) &&
    isStr(body.whatsapp_text) && strOrNull(body.block ?? null) && strOrNull(body.area ?? null) &&
    strOrNull(body.last_confirmed_at ?? null) && (status === "live" || status === "gone") &&
    size !== undefined && price !== undefined && photos !== undefined && dealer !== undefined;
  if (!ok) return null;
  return {
    slug: body.slug as string,
    code: body.code as string,
    title: body.title as string,
    property_type: body.property_type as string,
    size,
    block: (body.block as string | null) ?? null,
    area: (body.area as string | null) ?? null,
    status,
    price,
    last_confirmed_at: (body.last_confirmed_at as string | null) ?? null,
    photos,
    dealer,
    whatsapp_text: body.whatsapp_text as string,
  };
}

export const listingUrl = (slug: string): string =>
  `${API_BASE_URL.replace(/\/+$/, "")}/public/listings/${encodeURIComponent(slug)}`;

/** Fetches one public listing. Throws ListingRequestError with a kind the page can show. */
export async function fetchPublicListing(slug: string, signal?: AbortSignal): Promise<PublicListing> {
  if (!isValidSlug(slug)) throw new ListingRequestError("not_found");
  let response: Response;
  try {
    response = await fetch(listingUrl(slug), { signal, headers: { Accept: "application/json" } });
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
