import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { translator } from "@/i18n/i18n";
import MapHeader from "./MapHeader";

const header = () => render(<MemoryRouter><MapHeader title="Faisal Hills map" t={translator("en")} back /></MemoryRouter>);
const here = () => encodeURIComponent(window.location.href);

afterEach(() => {
  cleanup();
  document.cookie = "CognitoIdentityServiceProvider.c1.LastAuthUser=; max-age=0";
  vi.unstubAllEnvs();
  window.history.replaceState(null, "", "/");
});

describe("map header (specs 0063, 0064)", () => {
  it("Sign in is one-tap Google, coming back to this very page", () => {
    window.history.replaceState(null, "", "/faisal-hills?plot=FH-C-14");
    header();
    expect(screen.getByTestId("dealer-signin").textContent).toBe("Sign in");
    expect(screen.getByTestId("dealer-signin").getAttribute("href")).toBe(`https://app.righthand.pk/google?back=${here()}`);
    expect(screen.queryByTestId("dealer-menu")).toBeNull();
  });

  it("signed in: My profile, Plots I shared, Upgrade and Log out, each to its own portal page and back here", () => {
    vi.stubEnv("VITE_COGNITO_CLIENT_ID", "c1");
    document.cookie = "CognitoIdentityServiceProvider.c1.LastAuthUser=dealer";
    window.history.replaceState(null, "", "/faisal-hills?plot=FH-C-14");
    header();
    expect(screen.queryByTestId("dealer-signin")).toBeNull();
    fireEvent.click(screen.getByTestId("dealer-menu"));
    expect(screen.getByRole("link", { name: "My profile" }).getAttribute("href")).toBe(`https://app.righthand.pk/setup?back=${here()}`);
    expect(screen.getByRole("link", { name: "Plots I shared" }).getAttribute("href")).toBe(`https://app.righthand.pk/shared?back=${here()}`);
    expect(screen.getByRole("link", { name: "Upgrade" }).getAttribute("href")).toBe(`https://app.righthand.pk/gold?back=${here()}`);
    expect(screen.getByTestId("dealer-signout").getAttribute("href")).toBe(`https://app.righthand.pk/signout?back=${here()}`);
  });
});
