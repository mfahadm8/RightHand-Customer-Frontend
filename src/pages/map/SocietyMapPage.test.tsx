import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ok, setupListingTestEnv } from "@/test/renderListing";
import stock from "@/test/contract/backend-my-plots.json";
import plotLink from "@/test/contract/backend-plot-link.json";
import shard from "@/test/fx/search-99.json";
import type { DealerMarks } from "./dealer/dealerMap";
import SocietyMapPage from "./SocietyMapPage";

// The Leaflet canvas is replaced by its dealer marks as plain buttons: the page's logic is under test.
vi.mock("@/pages/plot/MapCanvas", () => ({
  default: ({ dealer }: { dealer?: DealerMarks | null }) => (
    <div data-testid="society-map">
      {dealer?.stamps.map((s) => <button key={s.key} type="button" data-testid="stamp" onClick={() => dealer.onStamp(s.key)}>{s.label}{s.more ? ` +${s.more}` : ""}</button>)}
      {dealer?.pins.map((p) => <button key={p.key} type="button" data-testid="pin" onClick={() => dealer.onPin(p.key)}>{p.text}</button>)}
    </div>
  ),
}));

const env = setupListingTestEnv();
const square = (lng: number, lat: number) => [Math.round(lng * 1e6), Math.round(lat * 1e6), 5000, 0, 0, 4000, -5000, 0];
const index = {
  v: 3, zoom: 16, society: { id: "faisal-hills", name: "Faisal Hills", prefix: "FH" }, blocks: [], areas: [], pins: {}, landmarks: [], anchors: [],
  outlines: [{ b: "A", o: square(72.80, 33.70) }, { b: "C", o: square(72.76, 33.69) }, { b: "Executive", o: square(72.81, 33.70) }],
  tiles: [{ x: 46020, y: 26243, b: ["A"], url: "/m/faisal-hills/190a552980535f65.json" }],
  search: { "99": "/m/faisal-hills/936b82b2047d0659.json" },
};
const gold = {
  ...stock, map: true,
  plots: [
    { ...stock.plots[0], society: "faisal-hills", block: "A Block", plot: "FH-A-99-A", demand: 12_500_000 },
    { ...stock.plots[0], code: "L13", society: "faisal-hills", wa: "https://wa.me/920000000000?text=L13" },
    { ...stock.plots[1], society: "faisal-hills", demand: 30_000_000 },
  ],
};
const serve = (files: Record<string, unknown>) =>
  env.fetchMock.mockImplementation(async (url: string) => (url in files ? ok(files[url]) : new Response("", { status: 404 })));
const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/:society" element={<SocietyMapPage />} />
        <Route path="/:society/:handle" element={<SocietyMapPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe("dealer society map (spec 0053)", () => {
  it("shows the dealer bar, one stamp per block and a gold pin per plotted card, and counts the open with d", async () => {
    vi.setSystemTime(new Date("2026-12-14T10:00:00"));
    serve({ "/m/faisal-hills/map.json": index, "/d/abc123def456/stock.json": gold, "/m/faisal-hills/936b82b2047d0659.json": shard });
    renderAt("/faisal-hills/abc123def456");
    expect(await screen.findByRole("link", { name: /Call Test Estate/ })).toBeTruthy();
    // Block A's card counts as +1 until its plot is found in the search files, then it is a pin.
    await waitFor(() => expect(screen.getAllByTestId("stamp").map((s) => s.textContent)).toEqual([
      "Test Estate, 0300 0000000: plots in Block A",
      "Test Estate, 0300 0000000: plots in Block C +1",
      "Test Estate, 0300 0000000: plots in Executive Block +1", // no plot number: counted on its block's stamp
    ]));
    expect((await screen.findByTestId("pin")).textContent).toBe("10 marla · 1.25 crore");
    await waitFor(() => expect(env.beacons.some((u) => /k=open&d=abc123def456/.test(u))).toBe(true));
    expect(screen.getByTestId("dealer-wa").getAttribute("href")).toBe("https://wa.me/920000000000?text=Hi%2C%20I'm%20interested%20in%20plots%20in%20Faisal%20Hills");
    vi.useRealTimers();
  });

  it("a stamp opens its block's cards; a pin sends `plot` with p2 and shows the location bar; WhatsApp sends `wa`", async () => {
    vi.setSystemTime(new Date("2026-12-14T10:00:00"));
    serve({ "/m/faisal-hills/map.json": index, "/d/abc123def456/stock.json": gold, "/m/faisal-hills/936b82b2047d0659.json": shard });
    renderAt("/faisal-hills/abc123def456");
    fireEvent.click((await screen.findAllByTestId("stamp"))[2]);
    const sheet = await screen.findByTestId("dealer-sheet");
    expect(sheet.textContent).toContain("Executive Block: 1 plots");
    expect(sheet.textContent).toContain("1 kanal · call for price"); // confirmed in October: stale
    expect(screen.getByTestId("dealer-ask-place").getAttribute("href")).toContain(encodeURIComponent("plots in Executive Block"));
    fireEvent.click(screen.getByTestId("dealer-ask-place"));
    expect(env.beacons.some((u) => /k=wa&d=abc123def456/.test(u))).toBe(true);
    vi.stubGlobal("navigator", { ...navigator, geolocation: { getCurrentPosition: vi.fn() } });
    fireEvent.click(await screen.findByTestId("pin"));
    // The events module's sharing part loads on the first tap, so `plot` may go a moment later.
    await waitFor(() => expect(env.beacons.some((u) => /k=plot&d=abc123def456.*&p2=FH-A-99-A/.test(u))).toBe(true));
    expect((await screen.findByTestId("dealer-sheet")).textContent).toContain("Plot A-99-A");
    expect(screen.getByTestId("location-notice").textContent).toMatch(/shared with the dealer/);
    vi.useRealTimers();
  });

  it("without a stock file it is the plain public map: no dealer, no stamps, no events", async () => {
    serve({ "/m/faisal-hills/map.json": index });
    renderAt("/faisal-hills/abc123def456");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Faisal Hills map");
    await screen.findByTestId("society-map");
    await waitFor(() => expect(env.fetchMock).toHaveBeenCalledWith("/d/abc123def456/stock.json", expect.anything()));
    expect(screen.queryByTestId("stamp")).toBeNull();
    expect(screen.queryByTestId("dealer-wa")).toBeNull();
    expect(env.beacons).toEqual([]);
  });

  it("a stock file without `map: true` (feature off) is the plain map too", async () => {
    serve({ "/m/faisal-hills/map.json": index, "/d/abc123def456/stock.json": stock });
    renderAt("/faisal-hills/abc123def456");
    await screen.findByTestId("society-map");
    await waitFor(() => expect(env.fetchMock).toHaveBeenCalledWith("/d/abc123def456/stock.json", expect.anything()));
    await new Promise((r) => setTimeout(r, 0));
    expect(screen.queryByTestId("stamp")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).className).not.toContain("sr-only");
    expect(env.beacons).toEqual([]);
  });

  it("a stock file with no listing in this society is the plain map too (no dealer layer, no events)", async () => {
    const elsewhere = { ...gold, plots: gold.plots.map((p) => ({ ...p, society: "other-town" })) };
    serve({ "/m/faisal-hills/map.json": index, "/d/abc123def456/stock.json": elsewhere });
    renderAt("/faisal-hills/abc123def456");
    await screen.findByTestId("society-map");
    await waitFor(() => expect(env.fetchMock).toHaveBeenCalledWith("/d/abc123def456/stock.json", expect.anything()));
    await new Promise((r) => setTimeout(r, 0));
    expect(screen.queryByTestId("stamp")).toBeNull();
    expect(screen.queryByTestId("dealer-wa")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).className).not.toContain("sr-only");
    expect(env.beacons).toEqual([]);
  });
});

describe("public listings on the society map (spec 0054)", () => {
  const dealer = (handle: string, name: string, cards: object[]) => ({ handle, name, phone_display: "0300 0000000", wa: "https://wa.me/920000000000", cards });
  const listings = { society: "faisal-hills", updated: "2026-12-14T10:00:00Z", dealers: [
    dealer("ali-estate", "Ali Estate", [{ plot: "FH-A-99", block: "Block A", size: "10 marla", deal: "sale", demand: 15_000_000, confirmed: "2026-12-10" }]),
    dealer("noor-homes", "Noor Homes", [{ plot: "FH-A-99", block: "Block A", size: "10 marla", deal: "sale", confirmed: "2026-12-01" }]),
  ] };

  it("draws a pin per plot; a tap lists every dealer there and sends `plot` with d; WhatsApp sends `wa` with d", async () => {
    vi.setSystemTime(new Date("2026-12-14T10:00:00"));
    serve({ "/m/faisal-hills/map.json": index, "/m/faisal-hills/listings.json": listings, "/m/faisal-hills/936b82b2047d0659.json": shard });
    renderAt("/faisal-hills");
    const pin = await screen.findByTestId("pin");
    expect(pin.textContent).toBe("10 marla · 1.5 crore");
    expect(screen.queryByTestId("stamp")).toBeNull();
    fireEvent.click(pin);
    await waitFor(() => expect(env.beacons.filter((u) => u.includes("k=plot")).map((u) => new URL(u, "http://x").searchParams.get("d"))).toEqual(["ali-estate", "noor-homes"]));
    const offers = await screen.findAllByTestId("public-offer");
    expect(screen.getByTestId("public-sheet").textContent).toContain("Plot A-99");
    expect(offers.map((o) => o.textContent)).toEqual([
      "Ali Estate10 marla · 1.5 croreConfirmed 10 DecWhatsApp",
      "Noor Homes10 marla · call for priceConfirmed 1 DecWhatsApp",
    ]);
    const wa = offers[0].querySelector("a")!;
    expect(wa.getAttribute("href")).toBe("https://wa.me/920000000000?text=Hi%2C%20I'm%20interested%20in%20plot%20FH-A-99");
    fireEvent.click(wa);
    expect(env.beacons.some((u) => /k=wa&d=ali-estate.*&p2=FH-A-99/.test(u))).toBe(true);
    vi.useRealTimers();
  });

  it("without listings.json it is the plain map, with no error and no events", async () => {
    serve({ "/m/faisal-hills/map.json": index });
    renderAt("/faisal-hills");
    await screen.findByTestId("society-map");
    await waitFor(() => expect(env.fetchMock).toHaveBeenCalledWith("/m/faisal-hills/listings.json", expect.anything()));
    await new Promise((r) => setTimeout(r, 0));
    expect(screen.queryByTestId("pin")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(env.beacons).toEqual([]);
  });

  it("a dealer link does not read the public file", async () => {
    serve({ "/m/faisal-hills/map.json": index, "/m/faisal-hills/listings.json": listings });
    renderAt("/faisal-hills/abc123def456");
    await screen.findByTestId("society-map");
    await waitFor(() => expect(env.fetchMock).toHaveBeenCalledWith("/d/abc123def456/stock.json", expect.anything()));
    expect(env.fetchMock).not.toHaveBeenCalledWith("/m/faisal-hills/listings.json", expect.anything());
  });
});

describe("5 free searches and shares a month, then sign in (spec 0064)", () => {
  const pickHit = async () => {
    fireEvent.change(await screen.findByTestId("map-search"), { target: { value: "99" } });
    fireEvent.click((await screen.findAllByRole("button", { name: /99/ }))[0]);
  };
  const month = new Date().toISOString().slice(0, 7);

  it("the 6th search this month opens Sign in to continue, and the search does not go through", async () => {
    serve({ "/m/faisal-hills/map.json": index, "/m/faisal-hills/936b82b2047d0659.json": shard });
    localStorage.setItem("rh-map-uses", JSON.stringify({ m: month, n: 4 }));
    renderAt("/faisal-hills");
    await pickHit();
    expect(screen.queryByTestId("signin-modal")).toBeNull();
    expect(JSON.parse(localStorage.getItem("rh-map-uses")!)).toEqual({ m: month, n: 5 });
    await pickHit();
    expect((await screen.findByTestId("signin-modal")).textContent).toContain("5 free searches and shares");
    expect(screen.getByTestId("signin-google").getAttribute("href")).toMatch(/^https:\/\/app\.righthand\.pk\/google\?back=/);
    expect(JSON.parse(localStorage.getItem("rh-map-uses")!)).toEqual({ m: month, n: 5 });
  });

  it("last month's count does not carry over, and a signed-in user is never counted", async () => {
    serve({ "/m/faisal-hills/map.json": index, "/m/faisal-hills/936b82b2047d0659.json": shard });
    localStorage.setItem("rh-map-uses", JSON.stringify({ m: "2000-01", n: 5 }));
    vi.stubEnv("VITE_COGNITO_CLIENT_ID", "client1");
    document.cookie = "CognitoIdentityServiceProvider.client1.LastAuthUser=dealer";
    renderAt("/faisal-hills");
    await pickHit();
    expect(screen.queryByTestId("signin-modal")).toBeNull();
    expect(JSON.parse(localStorage.getItem("rh-map-uses")!)).toEqual({ m: "2000-01", n: 5 });
    document.cookie = "CognitoIdentityServiceProvider.client1.LastAuthUser=; max-age=0";
    vi.unstubAllEnvs();
  });
});

describe("a Gold dealer's shared plot link (backend spec 0067)", () => {
  const SNAP = "/p/FH-C-14/abc123def456/plot.json";

  it("shows the dealer's bar with their number, and WhatsApp goes through the link's tap page", async () => {
    serve({ "/m/faisal-hills/map.json": index, [SNAP]: { ...plotLink, tap_url: "wa/" } });
    renderAt("/faisal-hills?plot=FH-C-14&by=abc123def456");
    expect(await screen.findByRole("link", { name: /Call Test Estate on 0000 0000000/ })).toBeTruthy();
    expect((await screen.findByTestId("shared-by-wa")).getAttribute("href")).toBe("/p/FH-C-14/abc123def456/wa/");
    expect(screen.getByRole("heading", { level: 1 }).className).toContain("sr-only");
    await screen.findByTestId("society-map");
  });

  it("a link with no dealer on it (Free or paused) is the plain map", async () => {
    serve({ "/m/faisal-hills/map.json": index, [SNAP]: { ...plotLink, business: null, paused: false } });
    renderAt("/faisal-hills?plot=FH-C-14&by=abc123def456");
    await waitFor(() => expect(env.fetchMock).toHaveBeenCalledWith(SNAP, expect.anything()));
    await new Promise((r) => setTimeout(r, 0));
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Faisal Hills map");
    expect(screen.queryByTestId("shared-by-wa")).toBeNull();
  });

  it("no `by`, a missing file or a malformed handle never shows a dealer", async () => {
    serve({ "/m/faisal-hills/map.json": index });
    renderAt("/faisal-hills?plot=FH-C-14&by=..%2Fx");
    await screen.findByTestId("society-map");
    await new Promise((r) => setTimeout(r, 0));
    expect(screen.queryByTestId("shared-by-wa")).toBeNull();
    expect(env.fetchMock.mock.calls.some(([u]) => String(u).startsWith("/p/"))).toBe(false);
  });

  it("without `by` it reads no plot link at all", async () => {
    serve({ "/m/faisal-hills/map.json": index });
    renderAt("/faisal-hills?plot=FH-C-14");
    await screen.findByTestId("society-map");
    expect(env.fetchMock.mock.calls.some(([u]) => String(u).startsWith("/p/"))).toBe(false);
  });
});
