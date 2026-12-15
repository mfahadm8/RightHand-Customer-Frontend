import { describe, expect, it } from "vitest";
import { loadAllSocietiesPage, loadListingPage, loadMapPage, pageLoader } from "./pageChunks";

describe("page chunks started before the first render", () => {
  it("picks the page a path opens", () => {
    expect(pageLoader("/l/abc")).toBe(loadListingPage);
    expect(pageLoader("/")).toBe(loadAllSocietiesPage);
    expect(pageLoader("/faisal-hills")).toBe(loadMapPage);
    expect(pageLoader("/faisal-hills/test-estate-abc123")).toBe(loadMapPage);
    for (const p of ["/p/FH-C-14/abc", "/d/abc", "/privacy", "/terms", "/data-deletion"]) expect(pageLoader(p)).toBeNull();
  });
});
