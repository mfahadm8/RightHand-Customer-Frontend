import { describe, expect, it } from "vitest";
import { translator } from "@/i18n/i18n";
import { fakeListing } from "@/test/listingFixture";
import {
  formatConfirmedDate,
  formatLocation,
  formatPkr,
  formatPrice,
  formatSize,
  hasCodeToken,
  shownAvailability,
  whatsappHref,
  whatsappText,
} from "./format";

const t = translator("en");
const locale = "en-PK";

describe("price", () => {
  it("shows price on request and no amount when the business shares it on request", () => {
    const text = formatPrice(fakeListing({ price: null, price_note: "on_request" }), t, locale);
    expect(text).toBe("Price on request");
    expect(text).not.toMatch(/PKR|\d/);
  });
  it("says the price is to be confirmed when the backend withholds it as not fresh", () => {
    const listing = fakeListing({ price: null, price_note: "needs_confirmation", availability: "unconfirmed" });
    expect(formatPrice(listing, t, locale)).toBe("Price to be confirmed");
  });
  it("never shows an amount for a listing that is not available, even if one is sent", () => {
    expect(formatPrice(fakeListing({ availability: "unconfirmed" }), t, locale)).not.toMatch(/PKR/);
    expect(formatPrice(fakeListing({ last_confirmed_at: null }), t, locale)).not.toMatch(/PKR/);
  });
  it("reads crore, lakh and small amounts", () => {
    expect(formatPkr(12_500_000, t, locale)).toBe("PKR 1.25 crore");
    expect(formatPkr(4_500_000, t, locale)).toBe("PKR 45 lakh");
    expect(formatPkr(50_000, t, locale)).toBe("PKR 50,000");
  });
  it("shows a range when max is above demand", () => {
    const price = (max: number) => fakeListing({ price: { demand_pkr: 12_000_000, max_pkr: max, display: "" } });
    expect(formatPrice(price(13_000_000), t, locale)).toBe("PKR 1.2 crore to PKR 1.3 crore");
    expect(formatPrice(price(12_000_000), t, locale)).toBe("PKR 1.2 crore");
  });
});

describe("availability shown", () => {
  it("follows the backend and only ever weakens it", () => {
    expect(shownAvailability(fakeListing())).toBe("available");
    expect(shownAvailability(fakeListing({ availability: "unconfirmed" }))).toBe("unconfirmed");
    expect(shownAvailability(fakeListing({ status: "gone", availability: "gone" }))).toBe("gone");
    expect(shownAvailability(fakeListing({ status: "gone", availability: "available" }))).toBe("gone");
  });
  it("is never available without a readable confirmation date", () => {
    expect(shownAvailability(fakeListing({ last_confirmed_at: null }))).toBe("unconfirmed");
    expect(shownAvailability(fakeListing({ last_confirmed_at: "not-a-date" }))).toBe("unconfirmed");
  });
});

describe("freshness date", () => {
  it("formats a date and refuses missing or bad ones", () => {
    expect(formatConfirmedDate("2026-11-28T09:00:00Z", locale)).toMatch(/28.*Nov.*2026/);
    expect(formatConfirmedDate(null, locale)).toBeNull();
    expect(formatConfirmedDate("not-a-date", locale)).toBeNull();
  });
});

describe("facts", () => {
  it("joins block/phase and area and skips blanks", () => {
    expect(formatLocation({ block_phase: "Block Z", area: "Example Town" })).toBe("Block Z, Example Town");
    expect(formatLocation({ block_phase: null, area: " " })).toBeNull();
  });
  it("names the size unit", () => {
    expect(formatSize({ value: 1250, unit: "sqft" }, t)).toBe("1250 sq ft");
    expect(formatSize(null, t)).toBeNull();
  });
});

describe("listing code token", () => {
  it("matches #<code> on a boundary, so #1 is not found in #12", () => {
    expect(hasCodeToken("listing #1 (Corner plot)", "1")).toBe(true);
    expect(hasCodeToken("listing #12", "1")).toBe(false);
    expect(hasCodeToken("About TST-12", "TST-1")).toBe(false);
    expect(hasCodeToken("Block 1, 10 marla", "1")).toBe(false);
  });
  it("appends the code when the text lacks it, and leaves it alone when present", () => {
    expect(whatsappText("About #12", "1")).toBe("About #12 (#1)");
    expect(whatsappText("Hi, listing #1 (plot)", "1")).toBe("Hi, listing #1 (plot)");
    expect(whatsappText("Hi", null)).toBe("Hi");
  });
});

describe("wa.me link", () => {
  it("uses the backend's number and text, which carries the code", () => {
    const url = new URL(whatsappHref(fakeListing()) as string);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/920000000000");
    expect(url.searchParams.get("text")).toBe("Hi, I'm interested in listing #1 (Test 10 marla plot)");
  });
  it("adds the code when the backend text lacks it", () => {
    const listing = fakeListing({ code: "1", whatsapp: { url: "https://wa.me/920000000000", text: "Hi #12" } });
    expect(new URL(whatsappHref(listing) as string).searchParams.get("text")).toBe("Hi #12 (#1)");
  });
  it("gives no link when there is none or it is not a wa.me link", () => {
    expect(whatsappHref(fakeListing({ whatsapp: null }))).toBeNull();
    expect(whatsappHref(fakeListing({ whatsapp: { url: "https://evil.example/920000000000", text: "x" } }))).toBeNull();
    expect(whatsappHref(fakeListing({ whatsapp: { url: "https://wa.me/123", text: "x" } }))).toBeNull();
  });
});
