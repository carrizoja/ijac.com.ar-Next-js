// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { businessPostalAddress } from "@/data/business";
import { services } from "@/data/services";
import { serviceDetailContent } from "@/i18n/services/detail";
import { getServiceWhatsAppUrl } from "@/i18n/whatsapp";
import ServiceDetailPage from "./page";

describe("ServiceDetailPage local SEO", () => {
  it("shows each FAQ as a collapsed accordion item in a single column", async () => {
    render(await ServiceDetailPage({ params: Promise.resolve({ slug: "armado-pcs-hardware" }) }));

    const details = screen.getByText("¿Dónde realizan el armado de PC Gamer en Almagro?").closest("details");
    expect(details).not.toBeNull();
    expect(details).not.toHaveAttribute("open");
    expect(details?.parentElement?.className).not.toMatch(/grid-cols-2/);
  });

  it("renders the localized FAQ heading and the shared business address in the provider schema", async () => {
    const { container } = render(
      await ServiceDetailPage({ params: Promise.resolve({ slug: "armado-pcs-hardware" }) }),
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: `${serviceDetailContent.es.faqHeading}: Armado de PC Gamer y Consultoría de Hardware en Almagro - CABA`,
      }),
    ).toBeInTheDocument();

    const schemas = Array.from(
      container.querySelectorAll('script[type="application/ld+json"]'),
    ).map((script) => JSON.parse(script.textContent ?? "{}"));
    const serviceSchema = schemas.find((schema) => schema["@type"] === "Service");
    expect(serviceSchema?.provider?.address).toEqual(businessPostalAddress);
  });
});

describe("ServiceDetailPage CTA", () => {
  it.each(services)("opens WhatsApp with a message about $slug", async ({ slug, title, ctaLabel }) => {
    render(await ServiceDetailPage({ params: Promise.resolve({ slug }) }));

    const cta = screen.getByRole("link", { name: ctaLabel });
    expect(cta).toHaveAttribute("href", getServiceWhatsAppUrl("es", title));
    expect(cta).toHaveAttribute("target", "_blank");
    expect(cta).toHaveAttribute("rel", "noopener noreferrer");
  });
});
