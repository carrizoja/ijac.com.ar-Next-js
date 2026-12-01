# Proposal

## Why

The Contact section (`src/app/components/Contact.tsx`) offers only outbound links (Maps, Instagram, WhatsApp, Facebook) and a `mailto:` button. A visitor without WhatsApp or a configured mail client has no way to reach the business from the site. The site is a static export with no server, so the form needs a hosted endpoint.

## What Changes

- Add a `ContactForm` client component (name, email, optional phone, message, hidden honeypot) that posts JSON to Web3Forms (`https://api.web3forms.com/submit`), which emails each submission to the business.
- Render it in the home Contact section between the cards and the CTA, and on `/contact` and `/en/contact` after the business hours, on a dark panel (those pages follow the light/dark theme; the form's glass styling needs a dark ground).
- Show sending, success and error states; the error state offers WhatsApp and email as a fallback.
- Add bilingual copy to `src/i18n/home/contact.ts`.
- Store the public Web3Forms access key in `src/data/business.ts`; while the key is empty the form is not rendered.
- Add a paragraph to the Spanish privacy policy stating that form submissions are processed by Web3Forms and delivered by email.

Out of scope: a server-side endpoint, CAPTCHA, file attachments, an English privacy policy.

## Capabilities

### New Capabilities
- `contact-form`: visitors can send a message from the site.

## Impact

- New: `src/app/components/ContactForm.tsx` and its test.
- Modified: `Contact.tsx`, `src/app/(es)/contact/page.tsx`, `src/app/en/contact/page.tsx`, `src/i18n/home/contact.ts`, `src/data/business.ts`, `src/app/(es)/politica-de-privacidad/page.tsx`.
- New third-party data processor: Web3Forms receives the submitted fields.
- No routing, metadata, sitemap or robots changes.

## Rollback

Revert the commit. No stored data is affected.
