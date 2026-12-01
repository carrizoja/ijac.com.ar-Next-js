import { getEnglishSlug } from "./services/catalog";

export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

const ENGLISH_PREFIX = /^\/en(?=\/|$)/;
/**
 * Spanish page paths whose English page uses a translated slug. Every other
 * English page is the Spanish path under /en.
 */
const englishPagePaths: Record<string, string> = {
  "/politica-de-privacidad": "/privacy-policy",
  "/terminos-y-condiciones": "/terms-and-conditions",
};

const spanishPagePaths: Record<string, string> = Object.fromEntries(
  Object.entries(englishPagePaths).map(([es, en]) => [en, es]),
);

export const availableEnglishPaths = new Set([
  "/",
  "/services",
  "/contact",
  "/blog",
  ...Object.keys(englishPagePaths),
]);

/** Drops one trailing slash, except from the root. */
function withoutTrailingSlash(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

/** Swaps a page path through a slug map, keeping a trailing slash if present. */
function translatePagePath(pathname: string, map: Record<string, string>): string {
  const bare = withoutTrailingSlash(pathname);
  const translated = map[bare];
  if (!translated) return pathname;
  return bare === pathname ? translated : `${translated}/`;
}

function splitUrl(value: string) {
  const suffixIndex = value.search(/[?#]/);
  const pathname = suffixIndex === -1 ? value : value.slice(0, suffixIndex);

  return {
    pathname: pathname.startsWith("/") ? pathname : `/${pathname}`,
    suffix: suffixIndex === -1 ? "" : value.slice(suffixIndex),
  };
}

export function getLocaleFromPath(value: string): Locale {
  return ENGLISH_PREFIX.test(splitUrl(value).pathname) ? "en" : "es";
}

export function stripLocalePrefix(value: string): string {
  const { pathname, suffix } = splitUrl(value);
  const strippedPath = pathname.replace(ENGLISH_PREFIX, "") || "/";

  return `${strippedPath}${suffix}`;
}

export function localizePath(value: string, locale: Locale): string {
  const isEnglish = getLocaleFromPath(value) === "en";
  const { pathname: unprefixedPath, suffix } = splitUrl(stripLocalePrefix(value));

  if (locale === "es") {
    const pathname = isEnglish ? translatePagePath(unprefixedPath, spanishPagePaths) : unprefixedPath;
    return `${pathname}${suffix}`;
  }

  const pathname = isEnglish ? unprefixedPath : translatePagePath(unprefixedPath, englishPagePaths);
  return `${pathname === "/" ? "/en" : `/en${pathname}`}${suffix}`;
}

export function getLocaleHref(value: string, locale: Locale): string {
  if (locale === "es") return localizePath(value, locale);

  // Look the page up by its Spanish path, without the trailing slash that
  // every exported URL carries.
  const { pathname, suffix } = splitUrl(localizePath(value, "es"));

  return availableEnglishPaths.has(withoutTrailingSlash(pathname))
    ? localizePath(value, locale)
    : `/en${suffix}`;
}

/** Path of a blog post in a locale, given that locale's slug. */
export function getBlogPostHref(slug: string, locale: Locale): string {
  return locale === "es" ? `/blog/${slug}` : `/en/blog/${slug}`;
}

export function getServiceDetailHref(slug: string, locale: Locale): string {
  if (locale === "en") {
    const englishSlug = getEnglishSlug(slug);
    if (englishSlug) return `/en/services/${englishSlug}`;
  }

  return `/services/${slug}`;
}

export const homeSections = ["services", "about", "testimonials", "contact"] as const;

export type HomeSection = (typeof homeSections)[number];

const homeSectionIds: Record<Locale, Partial<Record<HomeSection, string>>> = {
  es: {
    services: "servicios",
    about: "nosotros",
    testimonials: "testimonios",
    contact: "contacto",
  },
  en: {
    services: "services",
    about: "about",
    testimonials: "testimonials",
    contact: "contact",
  },
};

export function getHomeSectionId(
  section: HomeSection,
  locale: Locale,
): string | undefined {
  return homeSectionIds[locale][section];
}

export function isHomeSectionAvailable(section: HomeSection, locale: Locale): boolean {
  return getHomeSectionId(section, locale) !== undefined;
}

export function getHomeSectionHref(
  section: HomeSection,
  locale: Locale,
): string | undefined {
  const id = getHomeSectionId(section, locale);
  if (!id) return undefined;

  return `${localizePath("/", locale)}#${id}`;
}

function isPathAvailable(value: string, locale: Locale): boolean {
  if (locale === "es") return true;

  const { pathname } = splitUrl(stripLocalePrefix(value));
  return availableEnglishPaths.has(pathname);
}

/**
 * Resolves a navigation target for a locale, preferring a translated page and
 * degrading to the home-page section anchor while that page is untranslated.
 */
export function getNavHref(
  section: HomeSection,
  path: string,
  locale: Locale,
): string {
  const localeHref = getLocaleHref(path, locale);
  if (isPathAvailable(path, locale)) return localeHref;

  return getHomeSectionHref(section, locale) ?? localeHref;
}
