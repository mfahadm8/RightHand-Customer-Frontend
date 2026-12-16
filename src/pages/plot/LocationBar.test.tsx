import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { translator } from "@/i18n/i18n";

const t = translator("en");
const plot: [number, number] = [33.71, 72.75];
let urls: string[] = [];
const getCurrentPosition = vi.fn();
let LocationBar: typeof import("./LocationBar").default;

beforeEach(async () => {
  vi.resetModules(); // the found point lives for one page load
  LocationBar = (await import("./LocationBar")).default;
  urls = [];
  sessionStorage.clear();
  getCurrentPosition.mockReset();
  vi.stubGlobal("Image", class { set src(url: string) { urls.push(url); } });
  Object.defineProperty(navigator, "geolocation", { value: { getCurrentPosition }, configurable: true });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("location banner (spec 0051)", () => {
  it("never asks for the location until the buyer taps, then shows the distance and sends a rounded point", () => {
    render(<LocationBar to={plot} t={t} dealer />);
    expect(getCurrentPosition).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "See how far this plot is from you" }));
    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    const [ok] = getCurrentPosition.mock.calls[0] as [(p: { coords: { latitude: number; longitude: number } }) => void];
    fireEvent.click(document.body); // nothing else asks again
    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    act(() => ok({ coords: { latitude: 33.6844123, longitude: 73.0478987 } }));
    expect(screen.getByRole("status").textContent).toBe("This plot is 27.7 km from you (straight line)");
    expect(urls).toHaveLength(1);
    expect(urls[0]).toMatch(/k=loc&.*ll=33\.68%2C73\.05$/);
  });

  it("on deny (iPhone with Safari location off) says how to turn it on, instead of vanishing", () => {
    render(<LocationBar to={plot} t={t} dealer />);
    fireEvent.click(screen.getByRole("button", { name: "See how far this plot is from you" }));
    const [, denied] = getCurrentPosition.mock.calls[0] as [unknown, (e: { code: number }) => void];
    act(() => denied({ code: 1 }));
    expect(screen.getByTestId("location-bar")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toContain("Safari Websites");
    expect(urls).toHaveLength(0);
  });

  it("on a timeout offers to try again, and the retry asks once more", () => {
    render(<LocationBar to={plot} t={t} dealer={false} />);
    fireEvent.click(screen.getByRole("button", { name: "See how far this plot is from you" }));
    const [, failed] = getCurrentPosition.mock.calls[0] as [unknown, (e: { code: number }) => void];
    act(() => failed({ code: 3 }));
    fireEvent.click(screen.getByRole("button", { name: "Could not find where you are. Tap to try again." }));
    expect(getCurrentPosition).toHaveBeenCalledTimes(2);
  });

  it("on a dealer's link, says the area is shared with that dealer and links the privacy page", () => {
    render(<LocationBar to={plot} t={t} dealer />);
    expect(screen.getByTestId("location-notice").textContent).toBe("Your area (about 1 km) is shared with the dealer who sent this link. Privacy");
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("https://righthand.pk/privacy");
  });

  it("without a dealer, says the location stays on the phone and sends no loc", () => {
    render(<LocationBar to={plot} t={t} dealer={false} />);
    expect(screen.getByTestId("location-notice").textContent).toBe("Your location stays on your phone.");
    expect(screen.queryByRole("link", { name: "Privacy" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "See how far this plot is from you" }));
    const [ok] = getCurrentPosition.mock.calls[0] as [(p: { coords: { latitude: number; longitude: number } }) => void];
    act(() => ok({ coords: { latitude: 33.6844123, longitude: 73.0478987 } }));
    expect(screen.getByRole("status").textContent).toBe("This plot is 27.7 km from you (straight line)");
    expect(urls).toHaveLength(0);
  });

  it("the close button hides it for the session", () => {
    render(<LocationBar to={plot} t={t} dealer />);
    fireEvent.click(screen.getByRole("button", { name: "Hide" }));
    expect(screen.queryByTestId("location-bar")).toBeNull();
    expect(sessionStorage.getItem("rh-loc-off")).toBe("1");
    expect(getCurrentPosition).not.toHaveBeenCalled();
  });
});
