import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { translator } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";
import PlotSheet from "./PlotSheet";

const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, blocks: [], areas: [], pins: {},
  landmarks: [], anchors: [], outlines: [], tiles: [], search: {} } as unknown as MapIndex;
const picked = { name: "C-14", go: "https://www.google.com/maps/dir/?api=1&destination=1,2", code: "FH-C-14", block: "C", no: "14" };
const sheet = () => render(<PlotSheet picked={picked} index={index} mapUrl="" t={translator("en")} onShare={() => {}} onClose={() => {}} />);

afterEach(cleanup);

describe("plot sheet buttons", () => {
  it("ranks them: Directions filled, Share outlined, one tonal dealer button last", () => {
    sheet();
    expect(screen.getByRole("link", { name: "Directions" }).className).toContain("bg-neutral-900");
    expect(screen.getByTestId("map-share-link").className).toContain("border-neutral-900");
    expect(screen.getByTestId("map-share-link").className).not.toContain("bg-neutral-900");
    expect(screen.getAllByText(/^Dealer\?/)).toHaveLength(1);
  });

  it("sends any dealer through sign-up to the portal's new-listing form for this plot (specs 0054, 0055)", () => {
    sheet();
    const row = screen.getByRole("link", { name: "Dealer? Add this plot to your listings, free" });
    expect(row.getAttribute("href")).toBe(
      "https://admin.righthand.pk/signup?next=%2Flistings%2Fnew%3Fplot%3DFH-C-14%26society%3Dfaisal-hills");
  });
});
