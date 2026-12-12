import { describe, expect, it } from "vitest";

import { getServiceBySlug, getServiceSlugs } from "../../data/services.js";
import {
  getCanonicalSlug,
  getEnglishSlug,
  getServiceByLocaleSlug,
  getServiceCopyForLocale,
  getServiceScopeItems,
  getServiceSlugsForLocale,
} from "./catalog";

const slugMap: Array<[string, string]> = [
  ["ciberseguridad-proteccion-datos", "cybersecurity-data-protection"],
  ["armado-pcs-hardware", "pc-building-hardware-consulting"],
  ["redes-wifi-cableado", "wifi-networks-structured-cabling"],
  ["soporte-tecnico-pc-mac-apple", "technical-support-pc-mac-apple"],
  ["diseno-ux-ui", "ux-ui-design"],
  ["desarrollo-web-apps", "web-app-development"],
  ["data-science-inteligencia-artificial", "data-science-artificial-intelligence"],
  ["branding-marketing-digital", "branding-digital-marketing"],
];

describe("service slug mapping", () => {
  it.each(slugMap)("maps canonical slug %s to English slug %s", (slugEs, slugEn) => {
    expect(getEnglishSlug(slugEs)).toBe(slugEn);
  });

  it.each(slugMap)("maps English slug %s back to canonical slug %s", (slugEs, slugEn) => {
    expect(getCanonicalSlug(slugEn)).toBe(slugEs);
  });

  it("returns undefined for an unknown canonical slug", () => {
    expect(getEnglishSlug("not-a-real-service")).toBeUndefined();
  });

  it("returns undefined for an unknown English slug", () => {
    expect(getCanonicalSlug("not-a-real-service")).toBeUndefined();
  });
});

describe("getServiceSlugsForLocale", () => {
  it("returns the canonical Spanish slugs for es", () => {
    expect(getServiceSlugsForLocale("es")).toEqual(getServiceSlugs());
  });

  it("returns all 8 English slugs, one per canonical service", () => {
    expect(getServiceSlugsForLocale("en")).toEqual(slugMap.map(([, slugEn]) => slugEn));
  });
});

describe("getServiceCopyForLocale", () => {
  it("returns the raw Spanish catalog fields for es", () => {
    const source = getServiceBySlug("desarrollo-web-apps");
    const copy = getServiceCopyForLocale("desarrollo-web-apps", "es");

    expect(copy).toMatchObject({
      slug: "desarrollo-web-apps",
      slugEs: "desarrollo-web-apps",
      title: source?.title,
      desc: source?.desc,
      seoIntro: source?.seoIntro,
      fullDescription: source?.fullDescription,
      highlights: source?.highlights,
      ctaLabel: source?.ctaLabel,
      alt: source?.alt,
      src: source?.src,
    });
  });

  it("returns English copy for en, reusing the src from the Spanish catalog", () => {
    const source = getServiceBySlug("desarrollo-web-apps");
    const copy = getServiceCopyForLocale("desarrollo-web-apps", "en");

    expect(copy?.slug).toBe("web-app-development");
    expect(copy?.slugEs).toBe("desarrollo-web-apps");
    expect(copy?.src).toBe(source?.src);
    expect(copy?.title).not.toBe(source?.title);
  });

  it("reuses the exact reviewed English strings already used on the homepage cards", () => {
    const copy = getServiceCopyForLocale("ciberseguridad-proteccion-datos", "en");

    expect(copy).toMatchObject({
      title: "Cybersecurity and Data Protection for Businesses",
      desc: "Firewall control, local network monitoring, user administration, malware protection, and security cameras.",
      alt: "Cybersecurity and data protection for businesses in Buenos Aires",
    });
  });

  it("provides English seoIntro, fullDescription, highlights, and ctaLabel for every service", () => {
    for (const [slugEs] of slugMap) {
      const copy = getServiceCopyForLocale(slugEs, "en");

      expect(copy?.seoIntro).toBeTruthy();
      expect(copy?.fullDescription).toBeTruthy();
      expect(copy?.highlights.length).toBeGreaterThan(0);
      expect(copy?.ctaLabel).toBeTruthy();
    }
  });

  it("returns undefined for an unknown slug", () => {
    expect(getServiceCopyForLocale("not-a-real-service", "en")).toBeUndefined();
    expect(getServiceCopyForLocale("not-a-real-service", "es")).toBeUndefined();
  });
});

describe("getServiceByLocaleSlug", () => {
  it("resolves an English slug to the same copy as its canonical slug", () => {
    expect(getServiceByLocaleSlug("web-app-development", "en")).toEqual(
      getServiceCopyForLocale("desarrollo-web-apps", "en"),
    );
  });

  it("resolves a Spanish slug directly for es", () => {
    expect(getServiceByLocaleSlug("desarrollo-web-apps", "es")).toEqual(
      getServiceCopyForLocale("desarrollo-web-apps", "es"),
    );
  });

  it("returns undefined for an English slug looked up under es", () => {
    expect(getServiceByLocaleSlug("web-app-development", "es")).toBeUndefined();
  });

  it("returns undefined for an unknown slug in either locale", () => {
    expect(getServiceByLocaleSlug("not-a-real-service", "en")).toBeUndefined();
    expect(getServiceByLocaleSlug("not-a-real-service", "es")).toBeUndefined();
  });
});

describe("service SEO titles", () => {
  // Leaves room for the " | iJac IT Solutions" suffix within Google's ~65-character display.
  const MAX_SEO_TITLE_LENGTH = 45;

  it.each(["es", "en"] as const)(
    "keeps the page title of every %s service short",
    (locale) => {
      for (const slugEs of getServiceSlugs()) {
        const service = getServiceCopyForLocale(slugEs, locale);
        const pageTitle = service?.seoTitle ?? service?.title ?? "";
        expect(pageTitle.length, `${locale}/${slugEs}: ${pageTitle}`).toBeLessThanOrEqual(
          MAX_SEO_TITLE_LENGTH,
        );
      }
    },
  );
});

describe("getServiceScopeItems", () => {
  it("splits Spanish scope copy on its dash separators", () => {
    expect(
      getServiceScopeItems("Análisis de datos - Visualización de datos - Modelado predictivo", "es"),
    ).toEqual(["Análisis de datos", "Visualización de datos", "Modelado predictivo"]);
  });

  it("splits English scope copy on commas and the final 'and', capitalizing each item", () => {
    expect(
      getServiceScopeItems(
        "Firewall control, local network monitoring, malware protection, and security cameras.",
        "en",
      ),
    ).toEqual([
      "Firewall control",
      "Local network monitoring",
      "Malware protection",
      "Security cameras",
    ]);
  });

  it.each(["es", "en"] as const)("yields at least three items for every %s service", (locale) => {
    for (const slugEs of getServiceSlugs()) {
      const service = getServiceCopyForLocale(slugEs, locale)!;
      expect(getServiceScopeItems(service.desc, locale).length, slugEs).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("English service FAQs", () => {
  it.each(slugMap)("gives %s (%s) the same number of FAQs as its Spanish source", (slugEs) => {
    const spanish = getServiceBySlug(slugEs)!.faqs ?? [];
    const english = getServiceCopyForLocale(slugEs, "en")!.faqs ?? [];

    expect(english).toHaveLength(spanish.length);
    for (const faq of english) {
      expect(faq.question.trim()).not.toBe("");
      expect(faq.answer.trim()).not.toBe("");
    }
  });

  it.each(["es", "en"] as const)("carries the owner-answered FAQs on every %s service", (locale) => {
    const expectedCounts: Record<string, number> = {
      "ciberseguridad-proteccion-datos": 4,
      "armado-pcs-hardware": 4,
      "redes-wifi-cableado": 4,
      "soporte-tecnico-pc-mac-apple": 4,
      "diseno-ux-ui": 4,
      "desarrollo-web-apps": 5,
      "data-science-inteligencia-artificial": 4,
      "branding-marketing-digital": 3,
    };

    for (const slugEs of getServiceSlugs()) {
      const faqs = getServiceCopyForLocale(slugEs, locale)!.faqs ?? [];
      expect(faqs.length, slugEs).toBe(expectedCounts[slugEs]);
    }
  });

  it.each(["es", "en"] as const)("gives every %s service at least two FAQs", (locale) => {
    for (const slugEs of getServiceSlugs()) {
      const faqs = getServiceCopyForLocale(slugEs, locale)!.faqs ?? [];
      expect(faqs.length, slugEs).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("web design search terms on the web development service", () => {
  const service = getServiceBySlug("desarrollo-web-apps");

  it("pairs design with development in the Spanish title and SEO title", () => {
    expect(service?.seoTitle).toContain("Diseño y Desarrollo Web");
    expect(service?.title).toContain("Diseño y Desarrollo");
  });

  it("leads the Spanish meta description and full description with web design", () => {
    expect(service?.seoIntro.startsWith("Diseño y desarrollo web")).toBe(true);
    expect(service?.fullDescription).toContain("diseño web");
  });

  it("answers a question about hiring a web designer in both languages", () => {
    const englishFaqs = getServiceCopyForLocale("desarrollo-web-apps", "en")?.faqs ?? [];

    expect(service?.faqs?.some((faq) => /diseñador web/i.test(faq.question))).toBe(true);
    expect(englishFaqs.some((faq) => /web designer/i.test(faq.question))).toBe(true);
  });
});

describe("on-site support answer on the cybersecurity service", () => {
  it.each(["es", "en"] as const)("describes on-site visits as occasional, in CABA and Zona Norte (%s)", (locale) => {
    const faqs = getServiceCopyForLocale("ciberseguridad-proteccion-datos", locale)?.faqs ?? [];
    const onSite = faqs[1];

    expect(onSite.answer).toContain("Zona Norte");
    expect(onSite.answer).toContain("Colombres 195");
  });
});
