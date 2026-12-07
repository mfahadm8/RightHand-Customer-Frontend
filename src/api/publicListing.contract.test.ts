/**
 * Contract test (spec 0015): the parser against real backend bodies and the backend's OpenAPI
 * schema. See src/test/contract/README.md for where the fixtures come from.
 */
import { describe, expect, it } from "vitest";
import openapi from "../../docs/openapi/public.json";
import fresh from "@/test/contract/backend-listing-200.json";
import unconfirmed from "@/test/contract/backend-listing-unconfirmed.json";
import gone from "@/test/contract/backend-listing-gone.json";
import { parsePublicListing, PUBLIC_LISTING_KEYS } from "./publicListingParse";

interface Schema {
  required?: string[];
  properties?: Record<string, unknown>;
}
const schemas = openapi.components.schemas as Record<string, Schema>;
const required = (name: string): string[] => [...(schemas[name].required ?? [])].sort();

describe("backend contract", () => {
  it("reads every key of the OpenAPI PublicListing schema, and no other", () => {
    expect([...PUBLIC_LISTING_KEYS].sort()).toEqual(required("PublicListing"));
    expect(Object.keys(schemas.PublicListing.properties ?? {}).sort()).toEqual(required("PublicListing"));
  });

  it("matches the nested schemas", () => {
    const listing = parsePublicListing(fresh);
    expect(Object.keys(listing?.business ?? {}).sort()).toEqual(required("PublicBusiness"));
    expect(Object.keys(listing?.price ?? {}).sort()).toEqual(required("PublicPrice"));
    expect(Object.keys(listing?.whatsapp ?? {}).sort()).toEqual(required("PublicWhatsApp"));
    expect(Object.keys(listing?.size ?? {}).sort()).toEqual(required("PublicSize"));
  });

  it("accepts a real fresh listing body unchanged", () => {
    expect(parsePublicListing(fresh)).toEqual(fresh);
  });

  it("accepts the real unconfirmed and gone bodies with their availability", () => {
    expect(parsePublicListing(unconfirmed)?.availability).toBe("unconfirmed");
    expect(parsePublicListing(unconfirmed)?.price).toBeNull();
    expect(parsePublicListing(gone)?.availability).toBe("gone");
  });

  it("accepts the nullable fields the schema allows", () => {
    const body = {
      ...fresh,
      code: null,
      property_type: null,
      deal_type: null,
      size: null,
      block_phase: null,
      area: null,
      price: null,
      price_note: "on_request",
      business: { name: "Business A", logo_url: null, whatsapp_number: null },
      whatsapp: null,
    };
    expect(parsePublicListing(body)).toEqual(body);
  });

  it("ignores extra keys a newer backend may add", () => {
    expect(parsePublicListing({ ...fresh, tour: { url: "x" } })?.slug).toBe(fresh.slug);
  });

  it("rejects values outside the schema's enums", () => {
    expect(parsePublicListing({ ...fresh, availability: "maybe" })).toBeNull();
    expect(parsePublicListing({ ...fresh, property_type: "castle" })).toBeNull();
    expect(parsePublicListing({ ...fresh, size: { value: 1, unit: "acre" } })).toBeNull();
    expect(parsePublicListing({ ...fresh, price_note: "soon" })).toBeNull();
    expect(parsePublicListing({ ...fresh, photos: [{ url: "x" }] })).toBeNull();
  });
});
