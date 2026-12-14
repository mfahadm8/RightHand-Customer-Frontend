import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { translator } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";

const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, blocks: [], areas: [], pins: {},
  landmarks: [], anchors: [], outlines: [], tiles: [], search: {} } as unknown as MapIndex;
const picked = { name: "C-14", go: "https://maps.example/", code: "FH-C-14", block: "C", no: "14" };

async function sheet(portal: string) {
  vi.resetModules();
  vi.stubEnv("VITE_PORTAL_URL", portal);
  const { default: PlotSheet } = await import("./PlotSheet");
  render(<PlotSheet picked={picked} index={index} mapUrl="" t={translator("en")} onShare={() => {}} onClose={() => {}} />);
}

describe("Dealer? Add to my listings (spec 0054)", () => {
  afterEach(() => (cleanup(), vi.unstubAllEnvs()));

  it("links to the portal's prefilled new-listing form", async () => {
    await sheet("https://portal.test");
    expect(screen.getByTestId("map-add-listing").getAttribute("href")).toBe("https://portal.test/listings/new?plot=FH-C-14&society=faisal-hills");
    expect(screen.getByTestId("map-add-listing").textContent).toBe("Dealer? Add to my listings");
  });

  it("is hidden when VITE_PORTAL_URL is unset", async () => {
    await sheet("");
    expect(screen.queryByTestId("map-add-listing")).toBeNull();
  });
});
