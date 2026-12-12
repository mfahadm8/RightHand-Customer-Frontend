import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "./AppRoutes";

describe("unknown links (strengthening plan item 1)", () => {
  it("show a not-available page that points to righthand.pk, never the privacy page", async () => {
    render(<MemoryRouter initialEntries={["/x/broken-link"]}><AppRoutes /></MemoryRouter>);
    expect(await screen.findByText("This link is not available")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Search plots on righthand.pk" }).getAttribute("href")).toBe("https://righthand.pk");
    expect(screen.queryByText(/privacy/i)).toBeNull();
  });
});
