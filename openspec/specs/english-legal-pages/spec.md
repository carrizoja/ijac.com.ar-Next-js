# english-legal-pages Specification

## Purpose
TBD - created by archiving change english-legal-pages. Update Purpose after archive.

## Requirements

### Requirement: English legal pages exist and pair with the Spanish ones
The site MUST serve an English privacy policy at `/en/privacy-policy/` and English terms at `/en/terms-and-conditions/`, each `noindex`, canonical to itself, and advertising `es`, `en` and `x-default` alternates with the Spanish page as `es` and `x-default`. The Spanish legal pages MUST advertise the same alternates.

#### Scenario: English privacy policy
- **WHEN** a visitor opens `/en/privacy-policy/`
- **THEN** the page is in English, with sections 1 to 8 matching the Spanish policy
- **AND** it names Web3Forms, `G-8NYPRQK16F`, Consent Mode v2 advanced, the `cookie-consent` storage keys and the "Cookie settings" control

#### Scenario: English terms
- **WHEN** a visitor opens `/en/terms-and-conditions/`
- **THEN** the page is in English, with sections 1 to 9 matching the Spanish terms

#### Scenario: Language toggle
- **WHEN** a visitor on `/politica-de-privacidad/` switches to English
- **THEN** the link goes to `/en/privacy-policy/`, and back again from the English page

### Requirement: Locale links resolve with a trailing slash
`getLocaleHref` MUST find the English page for a path that ends in `/`.

#### Scenario: Contact page toggle
- **WHEN** a visitor on `/contact/` switches to English
- **THEN** the link goes to `/en/contact/`, not `/en`

### Requirement: Locale-aware legal links
The cookie banner MUST link to the legal pages of the current locale and MUST stay hidden on the legal pages of either locale until a withdrawal requests it. `BackButton` MUST use English labels and link home to `/en` on English pages.

#### Scenario: English banner
- **WHEN** the banner shows on an `/en` page
- **THEN** its links go to `/en/terms-and-conditions` and `/en/privacy-policy`
