import type { Metadata } from "next";

import type { BlogPostPair } from "@/lib/blog";

import {
  availableEnglishPaths,
  getServiceDetailHref,
  localizePath,
  type Locale,
} from "./routing";
import { getEnglishSlug } from "./services/catalog";

const BASE_URL = "https://ijac.com.ar";
const SERVICE_DETAIL_PATTERN = /^\/services\/(.+)$/;

function absoluteUrl(path: string): string {
  return `${BASE_URL}${path}`;
}

/** Extracts the canonical (Spanish) slug from a `/services/<slug>` path, if any. */
function serviceSlugFromPath(canonicalPath: string): string | undefined {
  return canonicalPath.match(SERVICE_DETAIL_PATTERN)?.[1];
}

/**
 * Reports whether an English page actually exists for a canonical Spanish
 * path. Pointing hreflang at a URL that 404s is worse than omitting it, so
 * callers must gate the `en` alternate on this.
 */
function hasEnglishAlternate(canonicalPath: string): boolean {
  const slugEs = serviceSlugFromPath(canonicalPath);
  if (slugEs) return Boolean(getEnglishSlug(slugEs));

  return availableEnglishPaths.has(canonicalPath);
}

/** Resolves the locale-specific path for a canonical Spanish path, translating service slugs. */
function resolvePath(canonicalPath: string, locale: Locale): string {
  const slugEs = serviceSlugFromPath(canonicalPath);
  if (slugEs) return getServiceDetailHref(slugEs, locale);

  return localizePath(canonicalPath, locale);
}

/**
 * Builds the `alternates` metadata block for a page, given its canonical
 * (Spanish) path and the locale it is rendered in: the correct `canonical`
 * for that locale, plus `languages` (es/en/x-default, x-default pointing at
 * the Spanish URL) when — and only when — an English counterpart exists.
 */
/** The site's link-preview image: the logo on a 1200x630 card. */
export const SITE_SHARE_IMAGE_URL =
  "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto:best,w_1200,h_630/v1755013017/ijac/logo_ijac_pos.png";

/**
 * Open Graph entry for the share image. A page that sets its own openGraph or twitter block
 * replaces the layout's wholesale, images included, so it must list this itself.
 */
export const siteShareImage = {
  url: SITE_SHARE_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: "iJac IT Solutions",
};

export function getSeoAlternates(
  canonicalPath: string,
  locale: Locale,
): NonNullable<Metadata["alternates"]> {
  const alternates: NonNullable<Metadata["alternates"]> = {
    canonical: absoluteUrl(resolvePath(canonicalPath, locale)),
  };

  if (hasEnglishAlternate(canonicalPath)) {
    const esUrl = absoluteUrl(canonicalPath);
    alternates.languages = {
      es: esUrl,
      en: absoluteUrl(resolvePath(canonicalPath, "en")),
      "x-default": esUrl,
    };
  }

  return alternates;
}

/**
 * Alternates for a blog post page: canonical to the post in `locale`, with
 * the reciprocal es/en/x-default pair (Spanish as x-default). Every post
 * exists in both languages, so the pair is always complete.
 */
export function getBlogPostAlternates(
  pair: BlogPostPair,
  locale: Locale,
): NonNullable<Metadata["alternates"]> {
  const esUrl = absoluteUrl(`/blog/${pair.es.slug}`);
  const enUrl = absoluteUrl(`/en/blog/${pair.en.slug}`);

  return {
    canonical: locale === "es" ? esUrl : enUrl,
    languages: { es: esUrl, en: enUrl, "x-default": esUrl },
  };
}
