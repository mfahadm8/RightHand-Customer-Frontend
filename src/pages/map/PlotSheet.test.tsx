import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { translator } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";
import PlotSheet from "./PlotSheet";

const index = { society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, landmarks: [], anchors: [], areas: [], pins: {}, blocks: [], outlines: [], tiles: [] } as unknown as MapIndex;

describe("plot sheet dealer row (spec 0055)", () => {
  it("sends a dealer to sign-up, back to the same plot; buyer buttons stay as they were", () => {
    const picked = { name: "C-14", go: "https://www.google.com/maps/dir/?api=1&destination=1,2", code: "FH-C-14" };
    render(<PlotSheet picked={picked} index={index} mapUrl="" t={translator("en")} onShare={() => {}} onClose={() => {}} />);
    const row = screen.getByRole("link", { name: "Dealer? Add this plot to your stock, free" });
    expect(row.getAttribute("href")).toBe("https://admin.righthand.pk/signup?next=%2Fmap%3Fplot%3DFH-C-14");
    expect(screen.getByRole("link", { name: "Directions" })).toBeTruthy();
    expect(screen.getByTestId("map-share-link")).toBeTruthy();
  });
});
