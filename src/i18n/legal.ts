import type { Locale } from "./routing";

/**
 * Date each legal document's text last changed (YYYY-MM-DD), shared by the
 * Spanish page and its English translation. Update it when the wording changes.
 */
export const legalLastUpdated = {
  privacy: "2026-12-01",
  terms: "2025-08-15",
} as const;

const intlLocale: Record<Locale, string> = { es: "es-AR", en: "en-US" };

/** Long date in the page's language; UTC so build and browser agree on the day. */
export function formatLegalDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
