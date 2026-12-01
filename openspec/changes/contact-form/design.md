# Design

## Endpoint

Web3Forms, chosen by the site owner over Formspree (50/month free) and a chat-api + Resend endpoint (more code, DNS setup). Free tier: 250 submissions/month.

Request: `POST https://api.web3forms.com/submit`, headers `Content-Type: application/json`, `Accept: application/json`, body:

```json
{ "access_key": "...", "subject": "Nuevo contacto desde ijac.com.ar (ES)", "from_name": "iJac IT Solutions website",
  "name": "...", "email": "...", "phone": "...", "message": "..." }
```

`email` becomes the reply-to address. Success is HTTP 200 with `{ "success": true }`; anything else (non-2xx, `success: false`, network error, invalid JSON) is treated as an error.

## Access key

Web3Forms access keys are public by design: they only route submissions to the owner's inbox. The key lives in `business.web3formsAccessKey` as a plain constant; an env var would add build friction without secrecy. While it is empty the form does not render, so a deploy without the key shows the existing links instead of a form that always fails.

## Spam

A visually hidden honeypot input (`botcheck`, off-screen, `tabIndex={-1}`, `aria-hidden`, `autoComplete="off"`). If it is filled, the component skips the request and shows the success state, so bots get no signal.

## States

`idle → sending → success | error`. While sending, the submit button is disabled and labeled with the sending copy. Success replaces nothing: it shows a status message (`role="status"`) and resets the form. Error shows an alert (`role="alert"`) with links to WhatsApp (`getWhatsAppUrl(locale)`) and `mailto:business.email`; field values are kept so the visitor can retry.

## Validation

Native constraints only: `required` on name, email, message; `type="email"`; `maxLength` (name 100, email 254, phone 30, message 2000). Each input has a visible `<label>`.

## Styling

Dark glass panel matching the cards (`bg-white/10 backdrop-blur-lg border-white/20`). The Contact section is intentionally dark in both themes, so no light-mode pairs are needed.
