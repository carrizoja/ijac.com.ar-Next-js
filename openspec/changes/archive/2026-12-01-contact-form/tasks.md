# Tasks

Strict TDD: write the test first and watch it fail before implementing.

## 1. Contact form

- [x] 1.1 Add failing tests in `src/app/components/ContactForm.test.tsx` for every scenario in the spec. Verify: all go red.
- [x] 1.2 Add bilingual copy to `src/i18n/home/contact.ts`, `web3formsAccessKey` to `src/data/business.ts`, and implement `ContactForm.tsx`. Verify: the test file passes.
- [x] 1.3 Render `ContactForm` in `Contact.tsx` between the cards and the CTA; extend `Contact.test.tsx`. Verify: existing and new Contact tests pass.
- [x] 1.4 Render `ContactForm` on `/contact` and `/en/contact` after the business hours, on a dark panel; extend both page tests. Verify: green, and a light-theme screenshot shows readable text.

## 2. Privacy policy

- [x] 2.1 Add a failing test in `src/app/(es)/politica-de-privacidad/page.test.tsx` for the Web3Forms paragraph, then add the paragraph. Verify: green.

## 3. Verification

- [x] 3.1 Run `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`. Verify: all clean.
- [x] 3.2 Set the real access key (provided by the site owner) before deploying, and send one live test submission. Verify: email received.
