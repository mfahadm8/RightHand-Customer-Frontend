import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PrivacyPolicy from "./PrivacyPolicy";

describe("PrivacyPolicy", () => {
  it("discloses Microsoft Clarity in English and Roman Urdu, with Microsoft's privacy statement", () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText(/We use Microsoft Clarity .* all text on the page masked/)).toBeTruthy();
    expect(screen.getByText(/Hum Microsoft Clarity se dekhte hain/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Microsoft's privacy statement" }).getAttribute("href")).toBe("https://privacy.microsoft.com/privacystatement");
  });
});
