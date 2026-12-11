import { describe, expect, it, vi } from "vitest";

vi.mock("next/font/local", () => ({
  default: ({ variable }: { variable: string }) => ({ variable }),
}));

import { spanishMetadata } from "./SiteDocument";

describe("spanishMetadata", () => {
  it("renders the brand exactly once in the default home title", () => {
    const title = spanishMetadata.title;
    const defaultTitle =
      typeof title === "object" && title && "default" in title
        ? String((title as { default: string }).default)
        : String(title);

    expect(defaultTitle.split("iJac IT Solutions").length - 1).toBe(1);
  });

  it("keeps the default home title within Google's ~60-character display", () => {
    const title = spanishMetadata.title as { default: string };

    expect(title.default.length).toBeLessThanOrEqual(60);
    expect(title.default).toContain("Almagro");
  });

  it("declares canonical and reciprocal hreflang alternates for the Spanish home", () => {
    expect(spanishMetadata.alternates).toEqual({
      canonical: "https://ijac.com.ar/",
      languages: {
        es: "https://ijac.com.ar/",
        en: "https://ijac.com.ar/en",
        "x-default": "https://ijac.com.ar/",
      },
    });
  });
});

describe("spanishMetadata description", () => {
  it("mentions web design alongside web development", () => {
    expect(String(spanishMetadata.description)).toContain("diseño y desarrollo web");
  });
});
