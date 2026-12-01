// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import EnglishPrivacyPolicy from "./page";

function sectionText(name: RegExp) {
  const heading = screen.getByRole("heading", { level: 2, name });
  return (heading.closest("section") as HTMLElement).textContent ?? "";
}

describe("English privacy policy", () => {
  it("has the English title and the eight sections of the Spanish policy, in order", () => {
    render(<EnglishPrivacyPolicy />);

    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent?.trim())).toEqual([
      "1. Information We Collect",
      "2. How We Use Your Information",
      "3. Use of Google Analytics",
      "4. Cookies and Consent",
      "5. Your Rights",
      "6. Data Security",
      "7. Data Retention",
      "8. Privacy Contact",
    ]);
  });

  it("names Web3Forms as the contact form processor", () => {
    render(<EnglishPrivacyPolicy />);

    expect(sectionText(/Information We Collect/)).toContain(
      "Messages sent through the contact form are processed by Web3Forms, an external service that delivers them by email to iJac IT Solutions.",
    );
  });

  it("describes the shipped consent behavior", () => {
    render(<EnglishPrivacyPolicy />);
    const text = sectionText(/Cookies and Consent/);

    expect(text).toContain("G-8NYPRQK16F");
    expect(text).toContain("Google Consent Mode v2 in advanced mode");
    for (const key of ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization", "_ga"]) {
      expect(text).toContain(key);
    }
    expect(text).toContain("cookieless pings");
    expect(text).toContain('"Cookie settings"');
    expect(text).toContain('"Configurar cookies"');
    expect(text).toContain("cookie-consent");
    expect(text).toContain("cookie-consent-date");
  });

  it("cites Argentine data protection law", () => {
    render(<EnglishPrivacyPolicy />);

    expect(sectionText(/Your Rights/)).toContain("Personal Data Protection Law 25,326");
  });

  it("links home to the English site", () => {
    render(<EnglishPrivacyPolicy />);

    expect(screen.getByRole("link", { name: "Go to home" })).toHaveAttribute("href", "/en");
    expect(screen.getByRole("button", { name: "Go back" })).toBeInTheDocument();
  });
});
