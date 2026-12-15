import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { translator } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";

const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, blocks: [], areas: [], pins: {},
  landmarks: [], anchors: [], outlines: [], tiles: [], search: {} } as unknown as MapIndex;
const picked = { name: "C-14", go: "https://www.google.com/maps/dir/?api=1&destination=1,2", code: "FH-C-14", block: "C", no: "14" };

async function sheet(portal: string) {
  vi.resetModules();
  vi.stubEnv("VITE_PORTAL_URL", portal);
  const { default: PlotSheet } = await import("./PlotSheet");
  render(<PlotSheet picked={picked} index={index} mapUrl="" t={translator("en")} onShare={() => {}} onClose={() => {}} />);
}

afterEach(() => (cleanup(), vi.unstubAllEnvs()));

describe("plot sheet dealer row (spec 0055)", () => {
  it("sends a dealer to sign-up, back to the same plot; buyer buttons stay as they were", async () => {
    await sheet("");
    const row = screen.getByRole("link", { name: "Dealer? Add this plot to your stock, free" });
    expect(row.getAttribute("href")).toBe("https://admin.righthand.pk/signup?next=%2Fmap%3Fplot%3DFH-C-14");
    expect(screen.getByRole("link", { name: "Directions" })).toBeTruthy();
    expect(screen.getByTestId("map-share-link")).toBeTruthy();
  });
});

describe("Dealer? Add to my listings (spec 0054)", () => {
  it("links to the portal's prefilled new-listing form, beside the sign-up row", async () => {
    await sheet("https://portal.test");
    expect(screen.getByTestId("map-add-listing").getAttribute("href")).toBe("https://portal.test/listings/new?plot=FH-C-14&society=faisal-hills");
    expect(screen.getByTestId("map-add-listing").textContent).toBe("Dealer? Add to my listings");
    expect(screen.getByTestId("map-dealer")).toBeTruthy();
  });

  it("is hidden when VITE_PORTAL_URL is unset", async () => {
    await sheet("");
    expect(screen.queryByTestId("map-add-listing")).toBeNull();
  });
});
