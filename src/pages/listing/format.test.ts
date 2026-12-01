import { describe, expect, it } from "vitest";
import { translator } from "@/i18n/i18n";
import { fakeListing } from "@/test/listingFixture";
import { formatConfirmedDate, formatLocation, formatPkr, formatPrice, whatsappHref, whatsappText } from "./format";

const t = translator("en");
const locale = "en-PK";

describe("price", () => {
  it("shows price on request and no amount when price is null", () => {
    const text = formatPrice(null, t, locale);
    expect(text).toBe("Price on request");
    expect(text).not.toMatch(/PKR|\d/);
  });
  it("reads crore, lakh and small amounts", () => {
    expect(formatPkr(12_500_000, t, locale)).toBe("PKR 1.25 crore");
    expect(formatPkr(4_500_000, t, locale)).toBe("PKR 45 lakh");
    expect(formatPkr(50_000, t, locale)).toBe("PKR 50,000");
  });
  it("shows a range when max is above demand", () => {
    expect(formatPrice({ demand_pkr: 12_000_000, max_pkr: 13_000_000 }, t, locale)).toBe(
      "PKR 1.2 crore to PKR 1.3 crore",
    );
    expect(formatPrice({ demand_pkr: 12_000_000, max_pkr: 12_000_000 }, t, locale)).toBe("PKR 1.2 crore");
  });
});

describe("freshness date", () => {
  it("formats a date and refuses missing or bad ones", () => {
    expect(formatConfirmedDate("2026-11-28T09:00:00Z", locale)).toMatch(/28.*Nov.*2026/);
    expect(formatConfirmedDate(null, locale)).toBeNull();
    expect(formatConfirmedDate("not-a-date", locale)).toBeNull();
  });
});

describe("location", () => {
  it("joins block and area and skips blanks", () => {
    expect(formatLocation({ block: "Block Z", area: "Example Town" })).toBe("Block Z, Example Town");
    expect(formatLocation({ block: null, area: " " })).toBeNull();
  });
});

describe("wa.me link", () => {
  it("carries the listing code and dealer digits only", () => {
    const href = whatsappHref(fakeListing());
    expect(href).not.toBeNull();
    const url = new URL(href as string);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/000000000000");
    expect(url.searchParams.get("text")).toContain("TST-0001");
  });
  it("appends the code when the prefilled text lacks it", () => {
    const listing = fakeListing({ whatsapp_text: "Hi, is this available?" });
    expect(whatsappText(listing)).toBe("Hi, is this available? (TST-0001)");
    expect(new URL(whatsappHref(listing) as string).searchParams.get("text")).toContain("TST-0001");
  });
  it("gives no link for an unusable number", () => {
    expect(whatsappHref(fakeListing({ dealer: { name: "X", logo_url: null, whatsapp: "123" } }))).toBeNull();
  });
});
