import { describe, expect, it } from "vitest";
import { dealerSignupUrl } from "./site";

describe("dealer sign-up from a plot (spec 0055)", () => {
  it("opens the portal's sign-up and comes back to the same plot", () => {
    expect(dealerSignupUrl("FH-C-14")).toBe("https://admin.righthand.pk/signup?next=%2Fmap%3Fplot%3DFH-C-14");
  });
});
