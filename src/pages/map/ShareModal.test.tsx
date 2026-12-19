import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { translator } from "@/i18n/i18n";
import type { PlotSnapshot } from "@/pages/plot/plotData";
import ShareModal from "./ShareModal";

const plot = { code: "FH-A-76", plot_no: "76", map_url: "", centroid: [33.7, 72.77], outline: [] } as unknown as PlotSnapshot;

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("Share pop-up loading states (spec 0064)", () => {
  it("shows skeletons for the link and the pictures until they come", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    render(<ShareModal plot={plot} name="A-76" society="faisal-hills" t={translator("en")} locale="en" onClose={() => {}} />);
    expect(await screen.findByTestId("share-link-loading")).toBeTruthy();
    expect(screen.getByTestId("share-send").hasAttribute("disabled")).toBe(true);
    expect(screen.getByTestId("share-copy").hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Share plot A-76")).toBeTruthy();
  });
});
