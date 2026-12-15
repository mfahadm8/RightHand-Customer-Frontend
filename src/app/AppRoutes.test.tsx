import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { AppRoutes } from "./AppRoutes";

afterEach(cleanup);

describe("unknown links (strengthening plan item 1)", () => {
  it("show a not-available page that points to righthand.pk, never the privacy page", async () => {
    render(<MemoryRouter initialEntries={["/x/y/broken-link"]}><AppRoutes /></MemoryRouter>);
    expect(await screen.findByText("This link is not available")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Search plots on righthand.pk" }).getAttribute("href")).toBe("https://righthand.pk");
    expect(screen.queryByText(/privacy/i)).toBeNull();
  });
});

describe("map paths (map.righthand.pk)", () => {
  it.each([["/faisal-hills"], ["/faisal-hills/test-estate-abc123"]])("%s opens the society map, not the not-available page", async (path) => {
    render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
    expect((await screen.findAllByText(/map/i)).length).toBeGreaterThan(0); // its loading or not-found state, from the map page
    expect(screen.queryByText("This link is not available")).toBeNull();
  });
});
