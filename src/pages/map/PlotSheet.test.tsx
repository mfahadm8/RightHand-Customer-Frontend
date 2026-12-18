import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { translator } from "@/i18n/i18n";
import type { MapIndex } from "@/pages/plot/societyMap";
import PlotSheet from "./PlotSheet";

// jsdom has no PointerEvent, so fireEvent.pointer* would drop clientY; a MouseEvent carries it.
if (!globalThis.PointerEvent) {
  globalThis.PointerEvent = class extends MouseEvent { pointerId: number; constructor(type: string, init: PointerEventInit = {}) { super(type, init); this.pointerId = init.pointerId ?? 0; } } as typeof PointerEvent;
}

const index = { v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, blocks: [], areas: [], pins: {},
  landmarks: [], anchors: [], outlines: [], tiles: [], search: {} } as unknown as MapIndex;
const picked = { name: "C-14", go: "https://www.google.com/maps/dir/?api=1&destination=1,2", code: "FH-C-14", block: "C", no: "14" };
const sheet = (onClose = () => {}) => render(<PlotSheet picked={picked} index={index} mapUrl="" t={translator("en")} onClose={onClose} />);
const open = () => sheet();
const drag = (dy: number) => {
  const grab = screen.getByTestId("map-grab");
  fireEvent.pointerDown(grab, { clientY: 300, pointerId: 1 });
  fireEvent.pointerMove(grab, { clientY: 300 + dy, pointerId: 1 });
  fireEvent.pointerUp(grab, { clientY: 300 + dy, pointerId: 1 });
};

afterEach(cleanup);

describe("plot sheet buttons", () => {
  it("ranks them: Directions filled, Share outlined; no separate dealer button (backend spec 0062)", () => {
    open();
    expect(screen.getByRole("link", { name: "Directions" }).className).toContain("bg-neutral-900");
    expect(screen.getByTestId("map-tab-share").className).toContain("border-neutral-900");
    expect(screen.getByTestId("map-tab-share").className).not.toContain("bg-neutral-900");
    expect(screen.queryByText(/^Dealer\?/)).toBeNull();
  });

  it("Share first says what happens, then goes through sign-in to the portal (specs 0062, 0063)", () => {
    open();
    fireEvent.click(screen.getByTestId("map-tab-share"));
    expect(screen.getByTestId("map-share-ask").textContent).toContain("Sign in once with Google");
    expect(screen.getByRole("link", { name: "Continue with Google" }).getAttribute("href")).toBe(
      "https://app.righthand.pk/signup?next=%2Fmap%3Fsociety%3Dfaisal-hills%26plot%3DFH-C-14%26share%3D1");
    fireEvent.click(screen.getByRole("button", { name: "Not now" }));
    expect(screen.queryByTestId("map-share-ask")).toBeNull();
  });

  it("a signed-in dealer's Share goes straight to the portal (spec 0063)", () => {
    document.cookie = "rh_dealer=1";
    open();
    expect(screen.getByTestId("map-share").tagName).toBe("A");
    expect(screen.queryByTestId("map-tab-share")).toBeNull();
    document.cookie = "rh_dealer=; max-age=0";
  });
});

describe("plot sheet size and drag", () => {
  it("shows Directions and Share in one row", () => {
    sheet();
    expect(screen.getByTestId("map-directions")).toBeTruthy();
    expect(screen.getByTestId("map-tab-share")).toBeTruthy();
  });

  it("swipe down folds to the title and buttons, down again closes, up opens", () => {
    let closed = 0;
    sheet(() => closed++);
    const grab = () => screen.getByTestId("map-grab").getAttribute("aria-expanded");
    drag(80);
    expect(grab()).toBe("false");
    expect(screen.getByTestId("map-directions")).toBeTruthy();
    drag(-60);
    expect(grab()).toBe("true");
    drag(80);
    expect(closed).toBe(0);
    drag(80);
    expect(closed).toBe(1);
  });

  it("follows the finger while dragging down", () => {
    sheet();
    const grab = screen.getByTestId("map-grab");
    fireEvent.pointerDown(grab, { clientY: 300, pointerId: 1 });
    fireEvent.pointerMove(grab, { clientY: 340, pointerId: 1 });
    expect(screen.getByTestId("plot-sheet").style.transform).toBe("translateY(40px)");
  });
});
