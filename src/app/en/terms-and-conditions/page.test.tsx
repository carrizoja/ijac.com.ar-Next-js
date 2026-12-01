// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import EnglishTerms from "./page";

describe("English terms and conditions", () => {
  it("has the English title and the nine sections of the Spanish terms, in order", () => {
    render(<EnglishTerms />);

    expect(screen.getByRole("heading", { level: 1, name: "Terms and Conditions" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent?.trim())).toEqual([
      "1. General Information",
      "2. Services Offered",
      "3. Use of Cookies",
      "4. Privacy and Data Protection",
      "5. Intellectual Property",
      "6. Limitation of Liability",
      "7. Changes",
      "8. Contact",
      "9. Governing Law",
    ]);
  });

  it("keeps Argentine law and Buenos Aires courts", () => {
    render(<EnglishTerms />);

    const text = document.body.textContent ?? "";
    expect(text).toContain("governed by the laws of the Argentine Republic");
    expect(text).toContain("competent courts of Buenos Aires, Argentina");
  });

  it("links home to the English site", () => {
    render(<EnglishTerms />);

    expect(screen.getByRole("link", { name: "Go to home" })).toHaveAttribute("href", "/en");
  });
});
