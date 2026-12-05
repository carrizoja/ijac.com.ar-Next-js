import { describe, expect, it } from "vitest";

import type { BlogPost, BlogPostPair } from "@/lib/blog";
import { getBlogPostAlternates, getSeoAlternates } from "./seo";

describe("getSeoAlternates", () => {
  it("builds canonical and reciprocal language alternates for the Spanish home", () => {
    expect(getSeoAlternates("/", "es")).toEqual({
      canonical: "https://ijac.com.ar/",
      languages: {
        es: "https://ijac.com.ar/",
        en: "https://ijac.com.ar/en",
        "x-default": "https://ijac.com.ar/",
      },
    });
  });

  it("builds canonical and reciprocal language alternates for the English home", () => {
    expect(getSeoAlternates("/", "en")).toEqual({
      canonical: "https://ijac.com.ar/en",
      languages: {
        es: "https://ijac.com.ar/",
        en: "https://ijac.com.ar/en",
        "x-default": "https://ijac.com.ar/",
      },
    });
  });

  it("builds alternates for the Spanish contact page", () => {
    expect(getSeoAlternates("/contact", "es")).toEqual({
      canonical: "https://ijac.com.ar/contact",
      languages: {
        es: "https://ijac.com.ar/contact",
        en: "https://ijac.com.ar/en/contact",
        "x-default": "https://ijac.com.ar/contact",
      },
    });
  });

  it("builds alternates for the English contact page", () => {
    expect(getSeoAlternates("/contact", "en")).toEqual({
      canonical: "https://ijac.com.ar/en/contact",
      languages: {
        es: "https://ijac.com.ar/contact",
        en: "https://ijac.com.ar/en/contact",
        "x-default": "https://ijac.com.ar/contact",
      },
    });
  });

  it("builds alternates for the Spanish services listing", () => {
    const alternates = getSeoAlternates("/services", "es");
    expect(alternates.canonical).toBe("https://ijac.com.ar/services");
    expect(alternates.languages).toEqual({
      es: "https://ijac.com.ar/services",
      en: "https://ijac.com.ar/en/services",
      "x-default": "https://ijac.com.ar/services",
    });
  });

  it("builds alternates for the English services listing", () => {
    const alternates = getSeoAlternates("/services", "en");
    expect(alternates.canonical).toBe("https://ijac.com.ar/en/services");
    expect(alternates.languages).toEqual({
      es: "https://ijac.com.ar/services",
      en: "https://ijac.com.ar/en/services",
      "x-default": "https://ijac.com.ar/services",
    });
  });

  it("resolves the translated slug for a Spanish service detail page", () => {
    const alternates = getSeoAlternates("/services/diseno-ux-ui", "es");
    expect(alternates.canonical).toBe("https://ijac.com.ar/services/diseno-ux-ui");
    expect(alternates.languages).toEqual({
      es: "https://ijac.com.ar/services/diseno-ux-ui",
      en: "https://ijac.com.ar/en/services/ux-ui-design",
      "x-default": "https://ijac.com.ar/services/diseno-ux-ui",
    });
  });

  it("resolves the translated slug for an English service detail page", () => {
    const alternates = getSeoAlternates("/services/diseno-ux-ui", "en");
    expect(alternates.canonical).toBe("https://ijac.com.ar/en/services/ux-ui-design");
    expect(alternates.languages).toEqual({
      es: "https://ijac.com.ar/services/diseno-ux-ui",
      en: "https://ijac.com.ar/en/services/ux-ui-design",
      "x-default": "https://ijac.com.ar/services/diseno-ux-ui",
    });
  });

  it("omits the English alternate for a path with no English counterpart", () => {
    const alternates = getSeoAlternates("/pagina-solo-en-espanol", "es");
    expect(alternates.canonical).toBe("https://ijac.com.ar/pagina-solo-en-espanol");
    expect(alternates.languages).toBeUndefined();
  });

  it.each([
    ["/politica-de-privacidad", "/en/privacy-policy"],
    ["/terminos-y-condiciones", "/en/terms-and-conditions"],
  ])("pairs the legal page %s with %s", (esPath, enPath) => {
    const languages = {
      es: `https://ijac.com.ar${esPath}`,
      en: `https://ijac.com.ar${enPath}`,
      "x-default": `https://ijac.com.ar${esPath}`,
    };
    expect(getSeoAlternates(esPath, "es")).toEqual({ canonical: `https://ijac.com.ar${esPath}`, languages });
    expect(getSeoAlternates(esPath, "en")).toEqual({ canonical: `https://ijac.com.ar${enPath}`, languages });
  });

  it.each([
    ["es", "https://ijac.com.ar/blog"],
    ["en", "https://ijac.com.ar/en/blog"],
  ] as const)("pairs the blog listing in %s", (locale, canonical) => {
    expect(getSeoAlternates("/blog", locale)).toEqual({
      canonical,
      languages: {
        es: "https://ijac.com.ar/blog",
        en: "https://ijac.com.ar/en/blog",
        "x-default": "https://ijac.com.ar/blog",
      },
    });
  });
});

describe("getBlogPostAlternates", () => {
  const common = { id: "wifi", title: "t", description: "d", date: "2026-12-01", type: "guide" as const, service: "redes-wifi-cableado", html: "", cover: "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg", coverAlt: "Rack" };
  const es: BlogPost = { ...common, locale: "es", slug: "wifi-oficina-caballito" };
  const en: BlogPost = { ...common, locale: "en", slug: "office-wifi-caballito" };
  const pair: BlogPostPair = { id: "wifi", es, en };
  const languages = {
    es: "https://ijac.com.ar/blog/wifi-oficina-caballito",
    en: "https://ijac.com.ar/en/blog/office-wifi-caballito",
    "x-default": "https://ijac.com.ar/blog/wifi-oficina-caballito",
  };

  it("is canonical to the Spanish post on the Spanish page", () => {
    expect(getBlogPostAlternates(pair, "es")).toEqual({ canonical: languages.es, languages });
  });

  it("is canonical to the English post on the English page", () => {
    expect(getBlogPostAlternates(pair, "en")).toEqual({ canonical: languages.en, languages });
  });
});
