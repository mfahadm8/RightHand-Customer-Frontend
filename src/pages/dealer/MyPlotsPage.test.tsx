import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ok, setupListingTestEnv } from "@/test/renderListing";
import stock from "@/test/contract/backend-my-plots.json";
import MyPlotsPage from "./MyPlotsPage";

const env = setupListingTestEnv();
const renderAt = (path = "/d/abc123def456?src=wa") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/d/:handle" element={<MyPlotsPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe("My plots (spec 0049)", () => {
  it("lists the dealer's live plots with block, size and confirmed date, under his name", async () => {
    vi.setSystemTime(new Date("2026-12-12T10:00:00"));
    env.fetchMock.mockResolvedValue(ok(stock));
    renderAt();
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Test Estate ke plots");
    expect(String(env.fetchMock.mock.calls[0][0])).toBe("/d/abc123def456/stock.json");
    expect(screen.getByRole("link", { name: /Call Test Estate/ }).getAttribute("href")).toBe("tel:+920000000000");
    const cards = screen.getAllByTestId("my-plot");
    expect(cards).toHaveLength(2); // the card with a non-wa.me link is dropped
    expect(cards[0].textContent).toContain("C Block");
    expect(cards[0].textContent).toContain("10 marla");
    expect(cards[0].getAttribute("href")).toContain("L12");
    vi.useRealTimers();
  });

  it("greys a plot not confirmed in 30 days and says so", async () => {
    vi.setSystemTime(new Date("2026-12-12T10:00:00"));
    env.fetchMock.mockResolvedValue(ok(stock));
    renderAt();
    const old = (await screen.findAllByTestId("my-plot")).find((c) => c.textContent?.includes("Executive"))!;
    expect(old.className).toContain("opacity-60");
    expect(old.textContent).toMatch(/not confirmed/i);
    vi.useRealTimers();
  });

  it("never shows a plot number or a price", async () => {
    env.fetchMock.mockResolvedValue(ok({ ...stock, plots: [{ ...stock.plots[0], price_pkr: 12000000, plot_no: "C-114" }] }));
    renderAt();
    await screen.findAllByTestId("my-plot");
    expect(document.body.textContent).not.toMatch(/12000000|1\.2 crore|C-114/);
  });

  it("tracks the open and each WhatsApp tap with the card's code", async () => {
    env.fetchMock.mockResolvedValue(ok(stock));
    renderAt();
    fireEvent.click((await screen.findAllByTestId("my-plot"))[0]);
    await waitFor(() => expect(env.beacons.some((u) => /^\/e\.gif\?k=open&d=/.test(u))).toBe(true));
    expect(env.beacons.some((u) => /^\/e\.gif\?k=wa&p=L12&d=/.test(u))).toBe(true);
  });

  it("says not found when the file is gone (Gold ended) or the handle is bad", async () => {
    env.fetchMock.mockResolvedValue(new Response("", { status: 404 }));
    renderAt();
    expect(await screen.findByText(/not found|nahi mila/i)).toBeTruthy();
    env.fetchMock.mockClear();
    renderAt("/d/..%2Fsecret");
    expect(env.fetchMock).not.toHaveBeenCalled();
  });
});

describe("office page (spec 0057)", () => {
  const office = (path = "/") => render(<MemoryRouter initialEntries={[path]}><Routes><Route path="/" element={<MyPlotsPage office="office" />} /></Routes></MemoryRouter>);
  const noor = { ...stock, business: { ...stock.business, name: "Noor Homes" }, plots: [{ ...stock.plots[0], code: "N1", wa: "https://wa.me/920000000001?text=N1" }] };

  it("lists every dealer's cards under the office title, each with its dealer; events carry each d", async () => {
    env.fetchMock.mockImplementation((url: string) => Promise.resolve(ok(url.startsWith("/s/") ? { title: "Test Office", dealers: ["test-estate", "noor"] }
      : url === "/d/noor/stock.json" ? noor : stock)));
    office();
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Test Office");
    expect(screen.queryByRole("link", { name: /Call/ })).toBeNull(); // no single dealer bar on an office page
    const cards = screen.getAllByTestId("my-plot");
    expect(cards.map((c) => c.querySelector("[data-testid=plot-dealer]")?.textContent)).toEqual(["Test Estate", "Noor Homes", "Test Estate"]);
    expect(cards[1].getAttribute("href")).toBe("https://wa.me/920000000001?text=N1");
    fireEvent.click(cards[1]);
    await waitFor(() => expect(env.beacons.filter((u) => u.startsWith("/e.gif?k=open&")).map((u) => new URLSearchParams(u.split("?")[1]).get("d"))).toEqual(["test-estate", "noor"]));
    expect(env.beacons.some((u) => /^\/e\.gif\?k=wa&p=N1&d=noor&/.test(u))).toBe(true);
  });

  it("says not active, without crashing, when the site file is missing or broken", async () => {
    env.fetchMock.mockResolvedValue(new Response("<html>", { status: 200 }));
    office();
    expect(await screen.findByText("This page is not active.")).toBeTruthy();
  });
});
