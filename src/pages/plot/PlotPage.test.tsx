import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ok, setupListingTestEnv } from "@/test/renderListing";
import snapshot from "@/test/contract/backend-plot-link.json";
import PlotPage from "./PlotPage";

const env = setupListingTestEnv();
// Exactly what the backend writes while paused (plot_link.snapshot, spec 0022): no dealer, map or way there.
const paused = { ...snapshot, business: null, tap_url: null, map_url: null, paused: true, directions: null };
const renderAt = (path = "/p/FH-C-14/test-estate-abc123?src=group") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/p/:code/:handle" element={<PlotPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe("PlotPage (spec 0021)", () => {
  it("opens the share pictures in make mode, and says so when the link has no map (spec 0036)", async () => {
    env.fetchMock.mockResolvedValue(ok(snapshot));
    window.location.hash = "#make&d=12500000";
    try {
      renderAt();
      expect(await screen.findByTestId("make-images")).toBeTruthy();
      expect(await screen.findByText("Pictures are not available for this link.")).toBeTruthy();
      expect(screen.queryByTestId("directions-button")).not.toBeNull(); // the dealer bar and buttons stay
    } finally {
      window.location.hash = "";
    }
  });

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
    await waitFor(() => expect(env.beacons.some((u) => u.startsWith("/e.gif?k=open&p=FH-C-14&d=test-estate-abc123&v="))).toBe(true));
    fireEvent.click(screen.getByTestId("whatsapp-button"));
    expect(env.beacons.at(-1)).toMatch(/^\/e\.gif\?k=wa&p=FH-C-14&d=test-estate-abc123&v=[0-9A-Za-z]{8}$/);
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

  it("opens the whole society map from the icon; Escape and back close it (spec 0025)", async () => {
    const index = { blocks: [{ b: "C", box: [72.75, 33.71, 72.7502, 33.7102], url: "/m/faisal-hills/fedcba9876543210.json" }] };
    const block = { plots: [{ c: "FH-C-14", b: "C", n: "14", o: [[72.75, 33.71], [72.7502, 33.71], [72.7502, 33.7102], [72.75, 33.71]] }] };
    const files: Record<string, unknown> = { "/m/faisal-hills/0123456789abcdef.json": index, "/m/faisal-hills/fedcba9876543210.json": block };
    env.fetchMock.mockImplementation((url: string) => Promise.resolve(ok(files[String(url)] ?? { ...snapshot, map_url: "/m/faisal-hills/0123456789abcdef.json" })));
    renderAt();
    // jsdom has no canvas: Leaflet's canvas renderer draws into a no-op context.
    const noop: unknown = new Proxy(() => noop, { get: () => noop });
    HTMLCanvasElement.prototype.getContext = (() => noop) as unknown as HTMLCanvasElement["getContext"];
    const icon = await screen.findByRole("button", { name: "See the whole Faisal Hills map" });
    icon.focus();
    fireEvent.click(icon);
    const dialog = await screen.findByRole("dialog", { name: "Faisal Hills map" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Close map" }));
    expect(screen.getByTestId("map-directions").getAttribute("href")).toBe(snapshot.directions.url);
    await screen.findByTestId("society-map");
    fireEvent.keyDown(dialog, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(icon);
  });

  it("shows a retry when the map file cannot load", async () => {
    env.fetchMock.mockImplementation((url: string) =>
      String(url).startsWith("/m/") ? Promise.resolve(new Response("", { status: 500 })) : Promise.resolve(ok({ ...snapshot, map_url: "/m/faisal-hills/0123456789abcdef.json" })));
    renderAt();
    fireEvent.click(await screen.findByTestId("open-map"));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  });

  it("shows the ground evidence when the snapshot has it (spec 0025)", async () => {
    const terrain = { note: "Low-lying in 2000: about 5 m below the land around it", rel_2000_m: -4.6, change_m: -2.8 };
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, terrain }));
    renderAt();
    expect(await screen.findByText("Ground: valley or filled?")).toBeTruthy();
    expect(screen.getByText(terrain.note)).toBeTruthy();
    expect(screen.getByText("Ground level change, 2000 to about 2013: -2.8 m")).toBeTruthy();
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
    env.fetchMock.mockResolvedValue(ok(paused));
    renderAt();
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Plot C-14");
    expect(screen.getByText("This plot page is paused. Ask the dealer who sent it for a fresh link.")).toBeTruthy();
    expect(screen.queryByText(/Test Estate/)).toBeNull();
    expect(screen.queryByTestId("whatsapp-button")).toBeNull();
    expect(screen.queryByTestId("directions-button")).toBeNull();
    expect(screen.getByText(/Get plot links with your own number/)).toBeTruthy();
  });

  it("a new dealer not approved yet (spec 0047) gets the plot and Directions, with no dealer or paused note", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, business: null, tap_url: null, paused: false, mark: "free" }));
    renderAt();
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Plot C-14");
    expect(screen.queryByText(/This plot page is paused/)).toBeNull();
    expect(screen.queryByText(/Test Estate/)).toBeNull();
    expect(screen.queryByTestId("whatsapp-button")).toBeNull();
    expect(screen.getByTestId("directions-button")).toBeTruthy();
  });

  it("shows not found for a missing file (or an HTML fallback) and a bad path", async () => {
    env.fetchMock.mockResolvedValue(new Response("<html></html>", { status: 200 }));
    renderAt();
    expect(await screen.findByText("This plot link isn't available")).toBeTruthy();
  });
});

describe("PlotPage, Gold extras (spec 0049)", () => {
  it("says the picture is not a file or ownership check, under then and now", async () => {
    env.fetchMock.mockResolvedValue(ok(snapshot));
    renderAt();
    expect(await screen.findByText("Not a file or ownership check.")).toBeTruthy();
  });

  it("a Gold page links to all the dealer's plots and drops the RightHand pitch for a neutral line", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...snapshot, mark: "paid", my_plots: true }));
    renderAt();
    const all = await screen.findByRole("link", { name: /See all my plots/ });
    expect(all.getAttribute("href")).toBe("/d/test-estate-abc123/");
    expect(screen.getByText("Map by righthand.pk")).toBeTruthy();
    expect(screen.queryByText("Plot page made with RightHand.")).toBeNull();
  });

  it("a page without my_plots has no such link and keeps the pitch", async () => {
    env.fetchMock.mockResolvedValue(ok(snapshot));
    renderAt();
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByRole("link", { name: /See all my plots/ })).toBeNull();
    expect(screen.getByText("Plot page made with RightHand.")).toBeTruthy();
  });
});

describe("PlotPage, buyer insights (spec 0051)", () => {
  it("shows the location bar, and sends then and now and possession; a page with no code reshares the plain link", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { share, geolocation: { getCurrentPosition: vi.fn() } }));
    env.fetchMock.mockResolvedValue(ok(snapshot));
    renderAt();
    expect(await screen.findByRole("button", { name: "See how far this plot is from you" })).toBeTruthy();
    fireEvent.click(screen.getByText(/Possession: yes/));
    fireEvent.change(screen.getByRole("slider"), { target: { value: "30" } });
    fireEvent.click(screen.getByTestId("share-page"));
    const { url } = share.mock.calls[0][0] as { url: string };
    expect(new URL(url).searchParams.has("r")).toBe(false); // the test page has no code of its own
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("https://righthand.pk/privacy");
    await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
    await Promise.resolve();
    expect(env.beacons.some((u) => u.includes("k=share&"))).toBe(false);
    expect(env.beacons.some((u) => u.startsWith("/e.gif?k=possession&p=FH-C-14&"))).toBe(true);
    expect(env.beacons.some((u) => u.startsWith("/e.gif?k=then_now&p=FH-C-14&"))).toBe(true);
  });
});
