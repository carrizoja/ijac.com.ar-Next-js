// @vitest-environment jsdom

import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));

import { LanguageToggle } from "./LanguageToggle";

describe("LanguageToggle", () => {
  beforeEach(() => {
    navigation.pathname = "/";
    window.history.replaceState({}, "", "/");
  });

  it("marks Spanish as current and preserves query and fragment in the English link", () => {
    window.history.replaceState({}, "", "/?campaign=spring#top");
    render(<LanguageToggle />);

    expect(screen.getByRole("group", { name: "Selector de idioma" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Idioma actual: Español" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
      "href",
      "/en?campaign=spring#top",
    );
  });

  it("falls back to the available English landing page from an untranslated route", () => {
    navigation.pathname = "/pagina-solo-en-espanol";
    window.history.replaceState({}, "", "/pagina-solo-en-espanol?from=nav#email");
    render(<LanguageToggle />);

    expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
      "href",
      "/en?from=nav#email",
    );
  });

  it("links the exported privacy policy URL to its English page", () => {
    navigation.pathname = "/politica-de-privacidad/";
    window.history.replaceState({}, "", "/politica-de-privacidad/");
    render(<LanguageToggle />);

    expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
      "href",
      "/en/privacy-policy/",
    );
  });

  it("links to the translated English contact page now that it is registered", () => {
    navigation.pathname = "/contact";
    window.history.replaceState({}, "", "/contact?from=nav#email");
    render(<LanguageToggle />);

    expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
      "href",
      "/en/contact?from=nav#email",
    );
  });

  it("exposes only the two language links, keeping the separator decorative", () => {
    render(<LanguageToggle />);

    const group = screen.getByRole("group", { name: "Selector de idioma" });
    const links = screen.getAllByRole("link");

    expect(links).toHaveLength(2);
    expect(group).toHaveTextContent(/^ESEN$/);
  });

  it("localizes its labels and marks English as current on the English route", () => {
    navigation.pathname = "/en";
    window.history.replaceState({}, "", "/en?campaign=spring#top");
    render(<LanguageToggle />);

    expect(screen.getByRole("group", { name: "Language selector" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Current language: English" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "View this page in Spanish" })).toHaveAttribute(
      "href",
      "/?campaign=spring#top",
    );
  });

  describe("with the page's hreflang alternates", () => {
    function setAlternates(alternates: Record<string, string>) {
      document.head.querySelectorAll('link[rel="alternate"]').forEach((link) => link.remove());
      for (const [lang, href] of Object.entries(alternates)) {
        const link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = lang;
        link.href = href;
        document.head.appendChild(link);
      }
    }

    const postAlternates = {
      es: "https://ijac.com.ar/blog/wifi-oficina-caballito/",
      en: "https://ijac.com.ar/en/blog/office-wifi-caballito/",
      "x-default": "https://ijac.com.ar/blog/wifi-oficina-caballito/",
    };

    afterEach(() => setAlternates({}));

    it("uses the page's English alternate when one exists", () => {
      setAlternates(postAlternates);
      navigation.pathname = "/blog/wifi-oficina-caballito/";
      window.history.replaceState({}, "", "/blog/wifi-oficina-caballito/?a=1#b");
      render(<LanguageToggle />);

      expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
        "href",
        "/en/blog/office-wifi-caballito/?a=1#b",
      );
    });

    it("uses the Spanish alternate on an English page", () => {
      setAlternates(postAlternates);
      navigation.pathname = "/en/blog/office-wifi-caballito/";
      window.history.replaceState({}, "", "/en/blog/office-wifi-caballito/");
      render(<LanguageToggle />);

      expect(screen.getByRole("link", { name: "View this page in Spanish" })).toHaveAttribute(
        "href",
        "/blog/wifi-oficina-caballito/",
      );
    });

    it("falls back to the routing helper without alternates", () => {
      navigation.pathname = "/contact/";
      window.history.replaceState({}, "", "/contact/");
      render(<LanguageToggle />);

      expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
        "href",
        "/en/contact/",
      );
    });

    it("ignores alternates left over from the previous page", () => {
      setAlternates(postAlternates);
      navigation.pathname = "/contact/";
      window.history.replaceState({}, "", "/contact/");
      render(<LanguageToggle />);

      expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
        "href",
        "/en/contact/",
      );
    });

    it("picks up alternates added to the head after it rendered", async () => {
      navigation.pathname = "/blog/wifi-oficina-caballito/";
      window.history.replaceState({}, "", "/blog/wifi-oficina-caballito/");
      render(<LanguageToggle />);

      await act(async () => {
        setAlternates(postAlternates);
        await Promise.resolve();
      });

      expect(screen.getByRole("link", { name: "Ver esta página en inglés" })).toHaveAttribute(
        "href",
        "/en/blog/office-wifi-caballito/",
      );
    });
  });
});
