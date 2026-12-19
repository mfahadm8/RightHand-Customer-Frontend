import { afterEach, describe, expect, it } from "vitest";
import { FREE_USES, spendOne } from "./uses";

afterEach(() => localStorage.clear());

describe("free searches and shares (spec 0064)", () => {
  it("allows 5 a month, then none until the next month", () => {
    const dec = new Date("2026-12-19T10:00:00Z"), jan = new Date("2027-01-02T10:00:00Z");
    for (let i = 0; i < FREE_USES; i++) expect(spendOne(dec)).toBe(true);
    expect(spendOne(dec)).toBe(false);
    expect(spendOne(jan)).toBe(true);
  });
});
