import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { translator } from "@/i18n/i18n";
import MapHeader from "./MapHeader";

const header = () => render(<MemoryRouter><MapHeader title="Faisal Hills map" t={translator("en")} back /></MemoryRouter>);

afterEach(() => {
  cleanup();
  document.cookie = "rh_dealer=; max-age=0";
  window.history.replaceState(null, "", "/");
});

describe("map header (spec 0063)", () => {
  it("Dealer sign in comes back to the same society and plot", () => {
    window.history.replaceState(null, "", "/faisal-hills?plot=FH-C-14");
    header();
    fireEvent.click(screen.getByTestId("dealer-signin"));
    expect(screen.getByTestId("dealer-signin").getAttribute("href")).toBe(
      "https://app.righthand.pk/signup?next=%2Fmap%3Fsociety%3Dfaisal-hills%26plot%3DFH-C-14");
    expect(screen.queryByTestId("dealer-menu")).toBeNull();
  });

  it("a signed-in dealer gets the menu: Profile, Plots I shared, Sign out back to this page", () => {
    document.cookie = "rh_dealer=1";
    window.history.replaceState(null, "", "/faisal-hills?plot=FH-C-14");
    header();
    expect(screen.queryByTestId("dealer-signin")).toBeNull();
    fireEvent.click(screen.getByTestId("dealer-menu"));
    expect(screen.getByRole("link", { name: "Profile" }).getAttribute("href")).toBe("https://app.righthand.pk/profile");
    expect(screen.getByRole("link", { name: "Plots I shared" }).getAttribute("href")).toBe("https://app.righthand.pk/profile#shared");
    expect(screen.getByTestId("dealer-signout").getAttribute("href")).toBe(
      `https://app.righthand.pk/signout?back=${encodeURIComponent(window.location.href)}`);
  });
});
