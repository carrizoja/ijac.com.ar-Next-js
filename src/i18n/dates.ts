import type { Locale } from "./routing";

const intlLocale: Record<Locale, string> = { es: "es-AR", en: "en-US" };

/** A YYYY-MM-DD date as a long date in the page's language; UTC so build and browser agree on the day. */
export function formatLongDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
