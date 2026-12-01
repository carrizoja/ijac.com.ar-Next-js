# Proposal

## Why

The privacy policy and terms exist only in Spanish. English visitors reach them from the English cookie banner and land on Spanish text, and the language toggle on those pages has no English page to switch to.

## What Changes

- Add `/en/privacy-policy` and `/en/terms-and-conditions`: formal English translations of the Spanish pages, same structure and styling, `noindex` like the Spanish ones. The English privacy policy reads storage keys and footer labels from the shared modules.
- Add a two-way path map in `src/i18n/routing.ts` (`/politica-de-privacidad` ↔ `/privacy-policy`, `/terminos-y-condiciones` ↔ `/terms-and-conditions`), applied by `localizePath`; register both Spanish paths in `availableEnglishPaths`. The toggle, hreflang alternates and banner links resolve the pair.
- `getLocaleHref` ignores a trailing slash when checking for an English page. Today `/contact/` (the real URL under `trailingSlash: true`) toggles to `/en` instead of `/en/contact/`.
- The cookie banner links to the legal pages of the current locale and stays hidden on both locales' legal pages.
- `BackButton` takes a locale: English labels, and its home link goes to `/en` on English pages.
- The Spanish legal pages advertise their English alternates.

Out of scope: the "last updated" line that shows the build date, the hardcoded "© 2025", sitemap entries (the pages stay `noindex`), legal review of the translation.

## Capabilities

### New Capabilities
- `english-legal-pages`: English privacy policy and terms, linked to their Spanish pair.

## Impact

- New: `src/app/en/privacy-policy/page.tsx`, `src/app/en/terms-and-conditions/page.tsx` and tests.
- Modified: `src/i18n/routing.ts`, `CookieConsent.tsx`, `BackButton.tsx`, both Spanish legal pages, `legal-metadata.test.ts`.
- `stripLocalePrefix` is unchanged, so `ClientRedirect` legacy handling is unaffected.

## Rollback

Revert the commit. No stored data is affected.
