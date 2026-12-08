import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ok, setupListingTestEnv } from "@/test/renderListing";
import snapshot from "@/test/contract/backend-plot-link.json";
import PlotPage from "./PlotPage";

const env = setupListingTestEnv();
const renderAt = (path = "/p/FH-C-14/test-estate-abc123?src=group") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/p/:code/:handle" element={<PlotPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe("PlotPage (spec 0021)", () => {
  it("shows the dealer's number first, the facts, possession and both actions", async () => {
    env.fetchMock.mockResolvedValue(ok(snapshot));
    renderAt();
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Plot C-14");
    expect(String(env.fetchMock.mock.calls[0][0])).toBe("/p/FH-C-14/test-estate-abc123/plot.json");
    const call = screen.getByRole("link", { name: /Call Test Estate/ });
    expect(call.getAttribute("href")).toBe("tel:+920000000000");
    expect(screen.getByText(/Possession: yes · confirmed/)).toBeTruthy();
    expect(screen.getByText(/Not a legal title/)).toBeTruthy();
    expect(screen.getByTestId("whatsapp-button").getAttribute("href")).toMatch(/^https:\/\/wa\.me\/920000000000\?text=/);
    expect(screen.getByTestId("directions-button").getAttribute("href")).toMatch(/google\.com\/maps\/dir/);
    expect(screen.getByText("Only Faisal Hills is on the map today")).toBeTruthy();
    expect(env.events).toEqual([["page_open", "FH-C-14", "group"]]);
  });

  it("says possession is old when its date is over 30 days ago, even if the file says fresh", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, possession: { ...snapshot.possession, as_of: "2020-01-01", stale: false } }));
    renderAt();
    expect(await screen.findByText(/Not reconfirmed for over 30 days/)).toBeTruthy();
  });

  it("sends WhatsApp taps through the tap page when the snapshot has one (spec 0023)", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, tap_url: "wa/" }));
    renderAt();
    const button = await screen.findByTestId("whatsapp-button");
    expect(button.getAttribute("href")).toMatch(/^\/p\/FH-C-14\/[A-Za-z0-9-]+\/wa\/$/);
  });

  it("ignores any tap_url other than the relative tap page", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, tap_url: "https://evil.example/" }));
    renderAt();
    expect((await screen.findByTestId("whatsapp-button")).getAttribute("href")).toBe(snapshot.business.whatsapp_url);
  });

  it("opens the whole society map from the icon, with directions to this plot (spec 0024)", async () => {
    const map = { plots: [{ c: "FH-C-14", b: "C", n: "14", o: [[72.75, 33.71], [72.7502, 33.71], [72.7502, 33.7102], [72.75, 33.71]] }] };
    env.fetchMock.mockImplementation((url: string) => Promise.resolve(ok(String(url).startsWith("/m/") ? map : { ...snapshot, map_url: "/m/faisal-hills/0123456789abcdef.json" })));
    renderAt();
    fireEvent.click(await screen.findByRole("button", { name: "See the whole Faisal Hills map" }));
    expect(await screen.findByRole("dialog", { name: "Faisal Hills map" })).toBeTruthy();
    expect(screen.getByTestId("map-directions").getAttribute("href")).toBe(snapshot.directions.url);
    fireEvent.click(screen.getByRole("button", { name: "Close map" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("has no map icon without a map file", async () => {
    env.fetchMock.mockResolvedValue(ok(snapshot));
    renderAt();
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByTestId("open-map")).toBeNull();
  });

  it("refuses a snapshot whose WhatsApp link does not carry the plot code", async () => {
    const business = { ...snapshot.business, whatsapp_url: "https://wa.me/920000000000?text=Hi" };
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, business }));
    renderAt();
    expect(await screen.findByRole("button", { name: "Try again" })).toBeTruthy();
  });

  it("a paused link (spec 0022) keeps the plot but shows no dealer, number, WhatsApp or Directions", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, business: null, paused: true }));
    renderAt();
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Plot C-14");
    expect(screen.getByText("This plot page is paused. Ask the dealer who sent it for a fresh link.")).toBeTruthy();
    expect(screen.queryByText(/Test Estate/)).toBeNull();
    expect(screen.queryByTestId("whatsapp-button")).toBeNull();
    expect(screen.queryByTestId("directions-button")).toBeNull();
    expect(screen.getByText(/Get plot links with your own number/)).toBeTruthy();
  });

  it("shows not found for a missing file (or an HTML fallback) and a bad path", async () => {
    env.fetchMock.mockResolvedValue(new Response("<html></html>", { status: 200 }));
    renderAt();
    expect(await screen.findByText("This plot link isn't available")).toBeTruthy();
  });
});
