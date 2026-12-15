import { describe, expect, it } from "vitest";
import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { fakeListing } from "@/test/listingFixture";
import { ok, renderAt, setupListingTestEnv } from "@/test/renderListing";
import fresh from "@/test/contract/backend-listing-200.json";

const env = setupListingTestEnv();

describe("ListingPage", () => {
  it("shows loading, then key facts with price and last confirmed date", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    expect(screen.getByRole("status").textContent).toContain("Loading listing");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Test 10 marla plot");
    expect(screen.getByTestId("listing-price").textContent).toContain("PKR 1.25 crore");
    expect(screen.getByTestId("listing-freshness").textContent).toMatch(/Last confirmed 28.*Nov.*2026/);
    expect(screen.getByText("Plot")).toBeTruthy();
    expect(screen.getByText("For sale")).toBeTruthy();
    expect(screen.getByText("10 marla")).toBeTruthy();
    expect(screen.getByText("Block Z, Example Town")).toBeTruthy();
    expect(screen.getByText("Available")).toBeTruthy();
    expect(String(env.fetchMock.mock.calls[0][0])).toContain("/public/listings/test-plot-1");
  });

  it("renders a real backend body (contract fixture), not an error", async () => {
    env.fetchMock.mockResolvedValue(ok(fresh));
    renderAt(`/l/${fresh.slug}`);
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Corner plot");
    expect(screen.getByTestId("listing-price").textContent).toContain("PKR 1.5 crore");
    expect(screen.getByText("Available")).toBeTruthy();
    expect(screen.getByText("Listing code 1")).toBeTruthy();
    expect(screen.queryByText("Something went wrong")).toBeNull();
  });

  it("hides the amount and says price on request when price is null", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing({ price: null, price_note: "on_request" })));
    renderAt();
    const price = await screen.findByTestId("listing-price");
    expect(price.textContent).toContain("Price on request");
    expect(price.textContent).not.toContain("PKR");
  });

  it("shows not found for a 404 and for a bad slug", async () => {
    env.fetchMock.mockResolvedValue(new Response("{}", { status: 404 }));
    renderAt();
    expect((await screen.findByRole("alert")).textContent).toContain("isn't available");
    cleanup();
    renderAt("/l/bad%20slug!");
    expect((await screen.findByRole("alert")).textContent).toContain("isn't available");
    expect(env.fetchMock).toHaveBeenCalledTimes(1);
  });

  it("shows an error with Try again that refetches", async () => {
    env.fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 })).mockResolvedValueOnce(ok(fakeListing()));
    renderAt();
    expect((await screen.findByRole("alert")).textContent).toContain("Something went wrong");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { level: 1 })).toBeTruthy();
    expect(env.fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shows the offline state when the network fails", async () => {
    env.fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    renderAt();
    expect((await screen.findByRole("alert")).textContent).toContain("No connection");
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  });

  it("renders Roman Urdu from ?lang=ur-Latn and switches back to English", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing({ price: null, price_note: "on_request" })));
    renderAt("/l/test-plot-1?lang=ur-Latn");
    // Roman Urdu is its own small file, loaded on demand (English stands in for a moment).
    await waitFor(() => expect(screen.getByTestId("listing-price").textContent).toContain("Qeemat poochne par"));
    expect(screen.getByTestId("whatsapp-button").textContent).toContain("WhatsApp par poochein");
    fireEvent.click(screen.getByTestId("lang-switch"));
    expect(screen.getByTestId("listing-price").textContent).toContain("Price on request");
  });
});
