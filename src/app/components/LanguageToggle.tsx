"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import { getLocaleFromPath, getLocaleHref, type Locale } from "@/i18n/routing";

const labels = {
  es: {
    group: "Selector de idioma",
    current: "Idioma actual: Español",
    alternate: "Ver esta página en inglés",
  },
  en: {
    group: "Language selector",
    current: "Current language: English",
    alternate: "View this page in Spanish",
  },
} as const;

function subscribeToUrlChange(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  // Metadata (and with it the hreflang alternates) can land in <head> after a
  // client-side navigation has already re-rendered the toggle.
  const headObserver = new MutationObserver(onChange);
  headObserver.observe(document.head, { childList: true, subtree: true, attributes: true });

  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
    headObserver.disconnect();
  };
}

/** Path of the page's `<link rel="alternate" hreflang>` for a locale, or "". */
function getAlternatePath(locale: Locale): string {
  const link = document.head.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${locale}"]`,
  );
  if (!link?.href) return "";

  try {
    return new URL(link.href).pathname;
  } catch {
    return "";
  }
}

const SEPARATOR = "\n";

/**
 * Snapshot of everything the links depend on, as one string so React can
 * compare it: the current URL and the es/en alternate paths of the page.
 */
function getClientSnapshot() {
  return [getBrowserUrl(), getAlternatePath("es"), getAlternatePath("en")].join(SEPARATOR);
}

function withoutTrailingSlash(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
}

function getBrowserUrl() {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

interface LanguageToggleProps {
  onNavigate?: () => void;
}

export function LanguageToggle({ onNavigate }: LanguageToggleProps) {
  const pathname = usePathname();
  const snapshot = useSyncExternalStore(
    subscribeToUrlChange,
    getClientSnapshot,
    () => [pathname, "", ""].join(SEPARATOR),
  );
  const [currentUrl, esAlternate, enAlternate] = snapshot.split(SEPARATOR);
  const alternates: Record<Locale, string> = { es: esAlternate, en: enAlternate };
  const currentLocale = getLocaleFromPath(pathname);
  const copy = labels[currentLocale];

  const currentPath = currentUrl.replace(/[?#].*$/, "");
  const urlSuffix = currentUrl.slice(currentPath.length);
  // Alternates describe this page only when the one for the current language
  // points here; otherwise they are left over from the previous page.
  const alternatesMatchPage =
    alternates[currentLocale] !== "" &&
    withoutTrailingSlash(alternates[currentLocale]) === withoutTrailingSlash(currentPath);

  const hrefFor = (locale: Locale) =>
    alternatesMatchPage && alternates[locale]
      ? `${alternates[locale]}${urlSuffix}`
      : getLocaleHref(currentUrl, locale);

  const link = (locale: Locale, text: string, accessibleName: string) => {
    const isCurrent = locale === currentLocale;

    return (
      <a
        href={hrefFor(locale)}
        hrefLang={locale}
        lang={locale}
        aria-label={accessibleName}
        aria-current={isCurrent ? "page" : undefined}
        onClick={onNavigate}
        className={`group inline-flex min-h-11 items-center px-1 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900 ${
          isCurrent
            ? "text-gray-900 dark:text-white"
            : "text-gray-600 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        }`}
      >
        {/* The label sits in its own positioning context so the underline hugs
            the glyphs while the anchor keeps a 44px touch target. */}
        <span className="relative">
          {text}
          <span
            aria-hidden="true"
            className={`absolute -bottom-1 left-0 h-0.5 w-full origin-center bg-brand-green transition-transform duration-300 ease-out ${
              isCurrent ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </span>
      </a>
    );
  };

  return (
    <div role="group" aria-label={copy.group} className="flex items-center gap-2">
      {link("es", "ES", currentLocale === "es" ? copy.current : copy.alternate)}
      <span
        aria-hidden="true"
        className="h-[3px] w-[3px] shrink-0 rounded-full bg-gray-400 dark:bg-neutral-700"
      />
      {link("en", "EN", currentLocale === "en" ? copy.current : copy.alternate)}
    </div>
  );
}
