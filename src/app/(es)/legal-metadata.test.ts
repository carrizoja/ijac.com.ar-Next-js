import { describe, expect, it } from "vitest";

import { metadata as privacyMetadata } from "./politica-de-privacidad/page";
import { metadata as termsMetadata } from "./terminos-y-condiciones/page";
import { metadata as englishPrivacyMetadata } from "../en/privacy-policy/page";
import { metadata as englishTermsMetadata } from "../en/terms-and-conditions/page";

/**
 * The legal pages are noindex. Without their own `alternates` they would
 * inherit the root layout's, which points at the home page. Each Spanish
 * page pairs with its English translation.
 */
describe.each([
  ["Spanish privacy", privacyMetadata, "/politica-de-privacidad", "/politica-de-privacidad", "/en/privacy-policy"],
  ["English privacy", englishPrivacyMetadata, "/en/privacy-policy", "/politica-de-privacidad", "/en/privacy-policy"],
  ["Spanish terms", termsMetadata, "/terminos-y-condiciones", "/terminos-y-condiciones", "/en/terms-and-conditions"],
  ["English terms", englishTermsMetadata, "/en/terms-and-conditions", "/terminos-y-condiciones", "/en/terms-and-conditions"],
])("%s metadata", (_name, metadata, self, esPath, enPath) => {
  it("is canonical to itself, not to the home page", () => {
    expect(metadata.alternates?.canonical).toBe(`https://ijac.com.ar${self}`);
  });

  it("pairs the Spanish and English pages", () => {
    expect(metadata.alternates?.languages).toEqual({
      es: `https://ijac.com.ar${esPath}`,
      en: `https://ijac.com.ar${enPath}`,
      "x-default": `https://ijac.com.ar${esPath}`,
    });
  });

  it("stays out of the index", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });
});

describe("English legal page titles", () => {
  it("names each page in English", () => {
    expect(englishPrivacyMetadata.title).toBe("Privacy Policy");
    expect(englishTermsMetadata.title).toBe("Terms and Conditions");
  });
});
