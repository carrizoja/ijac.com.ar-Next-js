// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import SpanishPrivacy from "./(es)/politica-de-privacidad/page";
import SpanishTerms from "./(es)/terminos-y-condiciones/page";
import EnglishPrivacy from "./en/privacy-policy/page";
import EnglishTerms from "./en/terms-and-conditions/page";

/**
 * "Last updated" is the date the document's text last changed, not the build
 * date; the copyright year follows the build year like the site footer.
 * The clock is pinned far ahead so a build-date value would show up.
 */
describe.each<[string, ComponentType, string, string]>([
  ["Spanish privacy policy", SpanishPrivacy, "Última actualización: 1 de diciembre de 2026", "© 2030 iJAC IT Solutions. Todos los derechos reservados."],
  ["English privacy policy", EnglishPrivacy, "Last updated: December 1, 2026", "© 2030 iJAC IT Solutions. All rights reserved."],
  ["Spanish terms", SpanishTerms, "Última actualización: 15 de agosto de 2025", "© 2030 iJAC IT Solutions. Todos los derechos reservados."],
  ["English terms", EnglishTerms, "Last updated: August 15, 2025", "© 2030 iJAC IT Solutions. All rights reserved."],
])("%s", (_name, Page, lastUpdated, copyright) => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2030-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows the document's fixed last-updated date, not the build date", () => {
    render(<Page />);

    expect(screen.getByText(/Última actualización:|Last updated:/).closest("p")?.textContent).toBe(lastUpdated);
  });

  it("shows the current year in the copyright line", () => {
    render(<Page />);

    expect(screen.getByText(/^©/).textContent).toBe(copyright);
  });
});
