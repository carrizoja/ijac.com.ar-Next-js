import { business } from "@/data/business";

import type { Locale } from "./routing";

/** wa.me addresses the number without a leading "+" or separators. */
const phoneNumber = business.phoneHref.replace(/\D/g, "");

const openingMessage: Record<Locale, string> = {
  es: "Hola iJAC, me interesa conocer más sobre sus servicios",
  en: "Hi iJAC, I'd like to know more about your services",
};

const serviceMessage: Record<Locale, string> = {
  es: "Hola iJac, me interesa conocer más sobre",
  en: "Hi iJac, I'd like to know more about",
};

/** Some service titles end in a location for SEO, e.g. "… en Almagro - CABA". */
const titleLocation = /\s+(?:en|in) Almagro\b.*$/;

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the WhatsApp entry point with an opening message the recipient
 * actually reads. `business.whatsappUrl` carries the Spanish wording, so
 * English visitors sent there would arrive with a Spanish draft already
 * typed for them.
 */
export function getWhatsAppUrl(locale: Locale): string {
  return buildWhatsAppUrl(openingMessage[locale]);
}

/** Same entry point, with a message that names the service the visitor was reading about. */
export function getServiceWhatsAppUrl(locale: Locale, serviceTitle: string): string {
  return buildWhatsAppUrl(`${serviceMessage[locale]} ${serviceTitle.replace(titleLocation, "")}`);
}
