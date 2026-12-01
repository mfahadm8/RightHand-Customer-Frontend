import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import type { PublicListing } from "@/api/publicListing";
import { setTrackSink, type TrackEvent } from "@/tracking/track";
import { fakeListing } from "@/test/listingFixture";
import ListingPage from "./ListingPage";

const ok = (body: PublicListing) => new Response(JSON.stringify(body), { status: 200 });

const renderAt = (path = "/l/test-plot-1?src=wa-agent") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/l/:slug" element={<ListingPage />} />
      </Routes>
    </MemoryRouter>,
  );

let fetchMock: ReturnType<typeof vi.fn>;
let events: Array<[TrackEvent, string, string | null]>;
let resetSink: () => void;

beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  events = [];
  resetSink = setTrackSink((event, props) => events.push([event, props.listing_code, props.source]));
});

afterEach(() => {
  cleanup();
  resetSink();
  vi.unstubAllGlobals();
});

describe("ListingPage", () => {
  it("shows loading, then key facts with price and last confirmed date", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    expect(screen.getByRole("status").textContent).toContain("Loading listing");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Test 10 marla plot");
    expect(screen.getByTestId("listing-price").textContent).toContain("PKR 1.25 crore");
    expect(screen.getByTestId("listing-freshness").textContent).toMatch(/Last confirmed 28.*Nov.*2026/);
    expect(screen.getByText("Plot")).toBeTruthy();
    expect(screen.getByText("10 marla")).toBeTruthy();
    expect(screen.getByText("Block Z, Example Town")).toBeTruthy();
    expect(screen.getByText("Available")).toBeTruthy();
    expect(String(fetchMock.mock.calls[0][0])).toContain("/public/listings/test-plot-1");
  });

  it("hides the amount and says price on request when price is null", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing({ price: null })));
    renderAt();
    const price = await screen.findByTestId("listing-price");
    expect(price.textContent).toContain("Price on request");
    expect(price.textContent).not.toContain("PKR");
  });

  it("never shows a confirmation date it does not have", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing({ last_confirmed_at: null })));
    renderAt();
    expect((await screen.findByTestId("listing-freshness")).textContent).toContain("not confirmed yet");
  });

  it("shows the sold state, hides the price and never says available", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing({ status: "gone" })));
    renderAt();
    expect((await screen.findByTestId("listing-gone")).textContent).toContain("Sold / no longer available");
    expect(screen.queryByTestId("listing-price")).toBeNull();
    expect(screen.queryByText("Available")).toBeNull();
    expect(document.body.textContent).not.toContain("1.25 crore");
    expect(screen.getByTestId("whatsapp-button").textContent).toContain("similar");
  });

  it("opens wa.me with the dealer number and the listing code, and tracks the tap", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    const link = await screen.findByTestId("whatsapp-button");
    const url = new URL(link.getAttribute("href") as string);
    expect(url.host).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain("TST-0001");
    expect(link.getAttribute("rel")).toContain("noopener");
    link.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(link);
    expect(events).toEqual([
      ["page_open", "TST-0001", "wa-agent"],
      ["whatsapp_tap", "TST-0001", "wa-agent"],
    ]);
  });

  it("renders photos lazily with alt text, the dealer card, and no tour slot", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    const first = await screen.findByAltText("Front view of the test plot");
    expect(first.getAttribute("loading")).toBe("eager");
    const second = screen.getByAltText("Test 10 marla plot, Photo 2 of 2");
    expect(second.getAttribute("loading")).toBe("lazy");
    expect(screen.getByText("Example Estate")).toBeTruthy();
    expect(screen.queryByTestId("tour-slot")).toBeNull();
    expect(document.body.textContent).not.toContain("0000000");
  });

  it("shows the dealer logo from the API with alt text", async () => {
    const dealer = { name: "Example Estate", logo_url: "https://cdn.example.test/logo.png", whatsapp: "+000000000000" };
    fetchMock.mockResolvedValue(ok(fakeListing({ dealer })));
    renderAt();
    expect((await screen.findByAltText("Example Estate logo")).getAttribute("src")).toBe(dealer.logo_url);
  });

  it("shows not found for a 404 and for a bad slug", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 404 }));
    renderAt();
    expect((await screen.findByRole("alert")).textContent).toContain("isn't available");
    cleanup();
    renderAt("/l/bad%20slug!");
    expect((await screen.findByRole("alert")).textContent).toContain("isn't available");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("shows an error with Try again that refetches", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 })).mockResolvedValueOnce(ok(fakeListing()));
    renderAt();
    expect((await screen.findByRole("alert")).textContent).toContain("Something went wrong");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { level: 1 })).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shows the offline state when the network fails", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    renderAt();
    expect((await screen.findByRole("alert")).textContent).toContain("No connection");
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  });

  it("renders Roman Urdu from ?lang=ur-Latn and switches back to English", async () => {
    fetchMock.mockResolvedValue(ok(fakeListing({ price: null })));
    renderAt("/l/test-plot-1?lang=ur-Latn");
    expect((await screen.findByTestId("listing-price")).textContent).toContain("Qeemat poochne par");
    expect(screen.getByTestId("whatsapp-button").textContent).toContain("WhatsApp par poochein");
    fireEvent.click(screen.getByTestId("lang-switch"));
    expect(screen.getByTestId("listing-price").textContent).toContain("Price on request");
  });
});
