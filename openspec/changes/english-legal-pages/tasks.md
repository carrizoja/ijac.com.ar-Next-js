# Tasks

Strict TDD: write the test first and watch it fail before implementing.

## 1. Routing

- [x] 1.1 Failing tests in `src/i18n/routing.test.ts` and `src/i18n/seo.test.ts` for the legal path pair (both directions, with query, fragment and trailing slash), the `/contact/` toggle, and unchanged results for `/`, `/services`, `/contact` and an unregistered path.
- [x] 1.2 Implement the path map, trailing-slash lookup, and register the legal paths. Verify: green.

## 2. Pages

- [x] 2.1 Failing tests for both English pages (content facts, headings, metadata) and the updated `legal-metadata.test.ts`.
- [x] 2.2 Write the English pages; add alternates to the Spanish pages. Verify: green.

## 3. Chrome

- [x] 3.1 Failing tests for locale-aware banner links and hiding, and for `BackButton` in English. Implement. Verify: green.

## 4. Verification

- [x] 4.1 `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`. Verify: clean; `out/en/privacy-policy/index.html` and `out/en/terms-and-conditions/index.html` exist with `noindex` and hreflang pairs; sitemap and robots unchanged.
