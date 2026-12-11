import type { Locale } from "../routing";

export type ContactCardKey = "location" | "instagram" | "whatsapp" | "facebook";

interface ContactCardCopy {
  title: string;
  subInfo: string;
}

export interface ContactContent {
  heading: string;
  intro: string;
  cards: Record<ContactCardKey, ContactCardCopy>;
  cta: string;
  form: ContactFormCopy;
}

export interface ContactFormCopy {
  heading: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  errorFallback: string;
  /** Shown when the visitor tries to send before solving the hCaptcha check. */
  captchaRequired: string;
  /** Email subject; tells the owner which locale the visitor wrote from. */
  subject: string;
}

export const contactContent: Record<Locale, ContactContent> = {
  es: {
    heading: "Contactanos",
    intro:
      "Estamos acá para ayudarte con tus necesidades tecnológicas. No dudes en contactarnos por cualquiera de estos medios.",
    cards: {
      location: { title: "Ubicación", subInfo: "Argentina" },
      instagram: { title: "Instagram", subInfo: "Seguinos en Instagram" },
      whatsapp: { title: "WhatsApp", subInfo: "Escribinos por WhatsApp" },
      facebook: { title: "Facebook", subInfo: "Seguinos en Facebook" },
    },
    cta: "¿Dudas? Mandanos un mail",
    form: {
      heading: "Escribinos",
      name: "Nombre",
      email: "Email",
      phone: "Teléfono (opcional)",
      message: "Mensaje",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      success: "¡Gracias! Recibimos tu mensaje y te responderemos a la brevedad.",
      error: "No pudimos enviar tu mensaje.",
      errorFallback: "Probá de nuevo o escribinos por",
      captchaRequired: "Completá la verificación de seguridad antes de enviar.",
      subject: "Nuevo contacto desde ijac.com.ar (ES)",
    },
  },
  en: {
    heading: "Contact Us",
    intro:
      "We're here to help you with your technology needs. Feel free to reach out through any of these channels.",
    cards: {
      location: { title: "Location", subInfo: "Argentina" },
      instagram: { title: "Instagram", subInfo: "Follow us on Instagram" },
      whatsapp: { title: "WhatsApp", subInfo: "Message us on WhatsApp" },
      facebook: { title: "Facebook", subInfo: "Follow us on Facebook" },
    },
    cta: "Questions? Send us an email",
    form: {
      heading: "Send us a message",
      name: "Name",
      email: "Email",
      phone: "Phone (optional)",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you! We received your message and will reply shortly.",
      error: "We couldn't send your message.",
      errorFallback: "Please try again or reach us via",
      captchaRequired: "Please complete the security check before sending.",
      subject: "Nuevo contacto desde ijac.com.ar (EN)",
    },
  },
};
