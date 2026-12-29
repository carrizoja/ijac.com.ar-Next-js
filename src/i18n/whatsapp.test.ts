import { describe, expect, it } from "vitest";

import { business } from "@/data/business";

import { getServiceWhatsAppUrl, getWhatsAppUrl } from "./whatsapp";

describe("getWhatsAppUrl", () => {
  it("reproduces the established Spanish link exactly", () => {
    // Pins the helper against the hardcoded URL so the two cannot drift.
    expect(getWhatsAppUrl("es")).toBe(business.whatsappUrl);
  });

  it("greets English visitors in English", () => {
    const message = decodeURIComponent(
      new URL(getWhatsAppUrl("en")).searchParams.get("text") ?? "",
    );

    expect(message).toBe("Hi iJAC, I'd like to know more about your services");
  });

  it("reaches the same number in both locales", () => {
    const numberFor = (url: string) => new URL(url).pathname;

    expect(numberFor(getWhatsAppUrl("en"))).toBe(numberFor(getWhatsAppUrl("es")));
    expect(numberFor(getWhatsAppUrl("es"))).toBe(
      `/${business.phoneHref.replace(/\D/g, "")}`,
    );
  });
});

describe("getServiceWhatsAppUrl", () => {
  const messageFor = (url: string) => new URL(url).searchParams.get("text");

  it("names the service in the visitor's language", () => {
    expect(messageFor(getServiceWhatsAppUrl("es", "Diseño Ux Ui"))).toBe(
      "Hola iJac, me interesa conocer más sobre Diseño Ux Ui",
    );
    expect(messageFor(getServiceWhatsAppUrl("en", "UX/UI Design"))).toBe(
      "Hi iJac, I'd like to know more about UX/UI Design",
    );
  });

  it("leaves the SEO location out of the message", () => {
    expect(
      messageFor(getServiceWhatsAppUrl("es", "Soporte Técnico para PC, Mac y Apple en Almagro - CABA")),
    ).toBe("Hola iJac, me interesa conocer más sobre Soporte Técnico para PC, Mac y Apple");
    expect(
      messageFor(
        getServiceWhatsAppUrl("en", "Custom Gaming PC Building and Hardware Consulting in Almagro, Buenos Aires"),
      ),
    ).toBe("Hi iJac, I'd like to know more about Custom Gaming PC Building and Hardware Consulting");
  });

  it("reaches the same number as the general link", () => {
    expect(new URL(getServiceWhatsAppUrl("es", "Diseño Ux Ui")).pathname).toBe(
      new URL(getWhatsAppUrl("es")).pathname,
    );
  });
});
