import { beforeEach, describe, expect, it } from "vitest";
import { countMade, NUDGE_AFTER } from "./nudge";

/** Spec 0055: the phone counts sets of share pictures; the sign-in nudge shows from the 5th. */
describe("share picture count", () => {
  beforeEach(() => localStorage.clear());
  it("counts on the phone, one per set", () => {
    const seen = Array.from({ length: NUDGE_AFTER }, () => countMade());
    expect(seen).toEqual([1, 2, 3, 4, 5]);
    expect(seen.filter((n) => n >= NUDGE_AFTER)).toHaveLength(1);
  });
});
