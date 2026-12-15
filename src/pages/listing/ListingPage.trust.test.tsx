/** Trust rules and acceptance criteria 1, 3 to 7 and 10 of spec 0015. */
import { describe, expect, it } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { fakeListing } from "@/test/listingFixture";
import { ok, renderAt, setupListingTestEnv } from "@/test/renderListing";
import unconfirmed from "@/test/contract/backend-listing-unconfirmed.json";
import gone from "@/test/contract/backend-listing-gone.json";

const env = setupListingTestEnv();

const chip = async () => screen.findByTestId("listing-availability");

describe("availability is never overstated", () => {
  it("shows 'Ask to confirm availability' and no price for the backend's unconfirmed body", async () => {
    env.fetchMock.mockResolvedValue(ok(unconfirmed));
    renderAt(`/l/${unconfirmed.slug}`);
    const head = await chip();
    expect(head.dataset.availability).toBe("unconfirmed");
    expect(head.textContent).toContain("Ask to confirm availability");
    expect(document.body.textContent).not.toContain("Available");
    expect(screen.getByTestId("listing-price").textContent).toContain("Price to be confirmed");
    expect(screen.getByTestId("listing-price").textContent).not.toContain("PKR");
  });

  it("does not say Available when the confirmation date is missing, even if the backend did", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing({ last_confirmed_at: null })));
    renderAt();
    expect((await chip()).dataset.availability).toBe("unconfirmed");
    expect(document.body.textContent).not.toContain("Available");
    expect(screen.getByTestId("listing-freshness").textContent).toContain("Not confirmed yet");
    expect(screen.getByTestId("listing-price").textContent).not.toContain("PKR");
  });

  it("says so in Roman Urdu too", async () => {
    env.fetchMock.mockResolvedValue(ok(unconfirmed));
    renderAt(`/l/${unconfirmed.slug}?lang=ur-Latn`);
    await chip();
    await waitFor(() => expect(document.body.textContent).toContain("Dastiyabi ki tasdeeq ke liye poochein"));
  });

  it("shows the sold state for the backend's gone body, hides the price, never says available", async () => {
    env.fetchMock.mockResolvedValue(ok(gone));
    renderAt(`/l/${gone.slug}`);
    expect((await screen.findByTestId("listing-gone")).textContent).toContain("Sold / no longer available");
    expect((await chip()).dataset.availability).toBe("gone");
    expect(screen.queryByTestId("listing-price")).toBeNull();
    expect(document.body.textContent).not.toMatch(/Available|PKR/);
    expect(screen.getByTestId("whatsapp-button").textContent).toContain("similar");
  });
});

describe("page content", () => {
  it("puts the key facts first on the page (AC1)", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    const heading = await screen.findByRole("heading", { level: 1 });
    const main = document.querySelector("main") as HTMLElement;
    const first = main.firstElementChild as HTMLElement;
    expect(first.contains(heading)).toBe(true);
    for (const text of ["Plot", "10 marla", "Block Z, Example Town", "PKR 1.25 crore", "Last confirmed"]) {
      expect(first.textContent).toContain(text);
    }
  });

  it("renders photos lazily with alt text from the title (AC5)", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    const first = await screen.findByAltText("Test 10 marla plot, Photo 1 of 2");
    expect(first.getAttribute("loading")).toBe("eager");
    expect(screen.getByAltText("Test 10 marla plot, Photo 2 of 2").getAttribute("loading")).toBe("lazy");
    expect(screen.queryByTestId("tour-slot")).toBeNull();
  });

  it("shows nothing broken when there are no photos (AC5)", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing({ photos: [] })));
    renderAt();
    await screen.findByRole("heading", { level: 1 });
    expect(document.querySelectorAll("img")).toHaveLength(0);
    expect(screen.queryByRole("region", { name: "Photos" })).toBeNull();
  });

  it("shows the business logo with alt text, or its initial when there is none (AC6)", async () => {
    const logo = "https://cdn.example.test/logo.png";
    env.fetchMock.mockResolvedValueOnce(
      ok(fakeListing({ photos: [], business: { name: "Example Estate", logo_url: logo, whatsapp_number: null } })),
    );
    const { unmount } = renderAt();
    expect((await screen.findByAltText("Example Estate logo")).getAttribute("src")).toBe(logo);
    unmount();
    env.fetchMock.mockResolvedValueOnce(ok(fakeListing({ photos: [] })));
    renderAt();
    expect(await screen.findByText("E")).toBeTruthy();
    expect(screen.getByText("Example Estate")).toBeTruthy();
    expect(document.querySelectorAll("img")).toHaveLength(0);
  });

  it("never prints the business number on the page", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    await screen.findByRole("heading", { level: 1 });
    expect(document.body.textContent).not.toContain("0000000");
  });
});

describe("WhatsApp and tracking", () => {
  it("opens wa.me with the business number and the #code, and tracks the tap (AC7, AC10)", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    const link = await screen.findByTestId("whatsapp-button");
    const url = new URL(link.getAttribute("href") as string);
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/920000000000");
    expect(url.searchParams.get("text")).toContain("#1");
    expect(link.getAttribute("rel")).toContain("noopener");
    link.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(link);
    expect(env.events).toEqual([
      ["page_open", "1", "wa-agent"],
      ["whatsapp_tap", "1", "wa-agent"],
    ]);
  });

  it("fires page_open once across re-renders such as a language switch (AC10)", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing()));
    renderAt();
    await screen.findByRole("heading", { level: 1 });
    fireEvent.click(screen.getByTestId("lang-switch"));
    fireEvent.click(screen.getByTestId("lang-switch"));
    await screen.findByText("Available");
    expect(env.events.filter(([event]) => event === "page_open")).toHaveLength(1);
  });

  it("shows no WhatsApp button when the business has no number", async () => {
    env.fetchMock.mockResolvedValue(ok(fakeListing({ whatsapp: null })));
    renderAt();
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByTestId("whatsapp-button")).toBeNull();
  });
});
