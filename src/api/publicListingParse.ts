/**
 * Runtime check of `GET /public/listings/{slug}` against the backend's OpenAPI contract
 * (`docs/openapi/public.json`, schema `PublicListing`). A changed or broken body is rejected,
 * so the page never renders facts it cannot trust. Unknown extra keys are ignored.
 */
import type {
  Availability,
  PriceNote,
  PropertyType,
  PublicBusiness,
  PublicListing,
  PublicPrice,
  PublicSize,
  PublicWhatsApp,
  SizeUnit,
} from "./publicListing";

/** Every key the parser reads; the contract test checks this against the OpenAPI schema. */
export const PUBLIC_LISTING_KEYS = [
  "slug", "code", "title", "property_type", "deal_type", "size", "block_phase", "area",
  "status", "availability", "status_label", "price", "price_note", "last_confirmed_at",
  "photos", "business", "whatsapp",
] as const satisfies ReadonlyArray<keyof PublicListing>;

type Obj = Record<string, unknown>;
const BAD = Symbol("bad");
type Bad = typeof BAD;

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

const oneOf =
  <T extends string>(values: readonly T[]) =>
  (v: unknown): v is T =>
    isStr(v) && (values as readonly string[]).includes(v);

const isPropertyType = oneOf<PropertyType>(["plot", "house", "flat", "commercial"]);
const isSizeUnit = oneOf<SizeUnit>(["marla", "kanal", "sqft"]);
const isDealType = oneOf<"sale" | "rent">(["sale", "rent"]);
const isStatus = oneOf<"live" | "gone">(["live", "gone"]);
const isAvailability = oneOf<Availability>(["available", "unconfirmed", "gone"]);
const isPriceNote = oneOf<PriceNote>(["needs_confirmation", "on_request", "gone"]);

/** `null` passes as null; a value passes through `ok`; anything else is BAD. */
const nullable = <T>(v: unknown, ok: (x: unknown) => x is T): T | null | Bad =>
  v === null || v === undefined ? null : ok(v) ? v : BAD;

const parseSize = (v: unknown): PublicSize | null | Bad => {
  if (v === null || v === undefined) return null;
  if (isObj(v) && isNum(v.value) && isSizeUnit(v.unit)) return { value: v.value, unit: v.unit };
  return BAD;
};

const parsePrice = (v: unknown): PublicPrice | null | Bad => {
  if (v === null || v === undefined) return null;
  if (!isObj(v) || !isNum(v.demand_pkr) || !isStr(v.display)) return BAD;
  const max = nullable(v.max_pkr, isNum);
  if (max === BAD) return BAD;
  return { demand_pkr: v.demand_pkr, max_pkr: max, display: v.display };
};

const parseBusiness = (v: unknown): PublicBusiness | Bad => {
  if (!isObj(v) || !isStr(v.name)) return BAD;
  const logo = nullable(v.logo_url, isStr);
  const number = nullable(v.whatsapp_number, isStr);
  if (logo === BAD || number === BAD) return BAD;
  return { name: v.name, logo_url: logo, whatsapp_number: number };
};

const parseWhatsApp = (v: unknown): PublicWhatsApp | null | Bad => {
  if (v === null || v === undefined) return null;
  if (isObj(v) && isStr(v.url) && isStr(v.text)) return { url: v.url, text: v.text };
  return BAD;
};

const parsePhotos = (v: unknown): string[] | Bad =>
  Array.isArray(v) && v.every(isStr) ? [...v] : BAD;

/** Returns the listing, or null when the body does not match the contract. */
export function parsePublicListing(body: unknown): PublicListing | null {
  if (!isObj(body)) return null;
  const { slug, title, status, availability, status_label: statusLabel } = body;
  if (!isStr(slug) || !isStr(title) || !isStatus(status) || !isAvailability(availability)) return null;
  if (!isStr(statusLabel)) return null;
  const fields = {
    code: nullable(body.code, isStr),
    property_type: nullable(body.property_type, isPropertyType),
    deal_type: nullable(body.deal_type, isDealType),
    size: parseSize(body.size),
    block_phase: nullable(body.block_phase, isStr),
    area: nullable(body.area, isStr),
    price: parsePrice(body.price),
    price_note: nullable(body.price_note, isPriceNote),
    // The contract says always a date-time; null is tolerated and shown as "not confirmed".
    last_confirmed_at: nullable(body.last_confirmed_at, isStr),
    photos: parsePhotos(body.photos),
    business: parseBusiness(body.business),
    whatsapp: parseWhatsApp(body.whatsapp),
  };
  const values: unknown[] = Object.values(fields);
  if (values.includes(BAD)) return null;
  return { slug, title, status, availability, status_label: statusLabel, ...(fields as Omit<
    PublicListing, "slug" | "title" | "status" | "availability" | "status_label"
  >) };
}
