// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getWhatsAppUrl } from "@/i18n/whatsapp";
import { BlogPostView } from "./BlogPostView";
import { BlogPostJsonLd } from "./BlogPostJsonLd";
import { makePair } from "./fixtures";

const { es, en } = makePair();

describe("BlogPostView", () => {
  it("renders the Spanish post with breadcrumb, label, date and body", () => {
    const { container } = render(<BlogPostView post={es} locale="es" />);

    const crumbs = screen.getByRole("navigation", { name: /breadcrumb|ruta|migas/i });
    expect(crumbs).toHaveTextContent("Inicio");
    expect(crumbs).toHaveTextContent("Blog");
    expect(screen.getByRole("link", { name: /Inicio/ })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /^(Ir a )?Blog$/ })).toHaveAttribute("href", "/blog");
    expect(screen.getByRole("heading", { level: 1, name: es.title })).toBeInTheDocument();
    expect(screen.getByText("Caso real")).toBeInTheDocument();
    expect(screen.getByText("1 de diciembre de 2026")).toBeInTheDocument();
    expect(container.querySelector(".blog-body")?.innerHTML).toBe(es.html);
    expect(screen.queryByText(/Actualizado/)).not.toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it("links to the related service and WhatsApp", () => {
    render(<BlogPostView post={es} locale="es" />);

    expect(screen.getByRole("link", { name: "Ver el servicio" })).toHaveAttribute(
      "href",
      "/services/redes-wifi-cableado",
    );
    expect(screen.getByRole("link", { name: "Escribinos por WhatsApp" })).toHaveAttribute("href", getWhatsAppUrl("es"));
  });

  it("renders both calls to action with the site's PrimaryButton style", () => {
    render(<BlogPostView post={es} locale="es" />);

    const service = screen.getByRole("link", { name: "Ver el servicio" });
    const whatsapp = screen.getByRole("link", { name: "Escribinos por WhatsApp" });
    expect(service.querySelector(".bg-brand-purple")).not.toBeNull();
    expect(whatsapp.querySelector(".bg-brand-green")).not.toBeNull();
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows the updated date and cover only when set", () => {
    const post = { ...es, updated: "2026-12-15", cover: "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg", coverAlt: "Rack de red" };
    render(<BlogPostView post={post} locale="es" />);

    expect(screen.getByText(/Actualizado/)).toHaveTextContent("15 de diciembre de 2026");
    expect(screen.getByRole("img", { name: "Rack de red" })).toHaveAttribute(
      "src",
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_fill,g_auto,w_1600,h_900/v1/blog/cover.jpg",
    );
  });

  it("renders the English post with English links", () => {
    render(<BlogPostView post={en} locale="en" />);

    expect(screen.getByRole("link", { name: /^(Go to )?Home$/ })).toHaveAttribute("href", "/en");
    expect(screen.getByRole("link", { name: /^(Go to )?Blog$/ })).toHaveAttribute("href", "/en/blog");
    expect(screen.getByText("December 1, 2026")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See the service" })).toHaveAttribute(
      "href",
      "/en/services/wifi-networks-structured-cabling",
    );
  });

  it("falls back to the Spanish service page when the service has no English page", async () => {
    vi.resetModules();
    vi.doMock("@/i18n/services/catalog", async (importOriginal) => ({
      ...(await importOriginal<typeof import("@/i18n/services/catalog")>()),
      getEnglishSlug: () => undefined,
    }));
    const { BlogPostView: View } = await import("./BlogPostView");
    render(<View post={en} locale="en" />);

    expect(screen.getByRole("link", { name: "See the service" })).toHaveAttribute(
      "href",
      "/services/redes-wifi-cableado",
    );
    vi.doUnmock("@/i18n/services/catalog");
  });
});

describe("BlogPostJsonLd", () => {
  function jsonLd(container: HTMLElement) {
    return JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent!);
  }

  it("describes the post as a BlogPosting by the business", () => {
    const { container } = render(<BlogPostJsonLd post={{ ...es, updated: "2026-12-15" }} />);

    expect(jsonLd(container)).toMatchObject({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: es.title,
      description: es.description,
      datePublished: "2026-12-01",
      dateModified: "2026-12-15",
      inLanguage: "es-AR",
      url: "https://ijac.com.ar/blog/wifi-oficina-caballito/",
      author: { "@type": "Person", name: "José Carrizo" },
      publisher: { "@type": "Organization", name: "iJac IT Solutions", url: "https://ijac.com.ar" },
    });
  });

  it("gives Google the same 16:9 crop of the cover the page shows", () => {
    const post = { ...es, cover: "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg", coverAlt: "Rack" };
    const { container } = render(<BlogPostJsonLd post={post} />);

    expect(jsonLd(container).image).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_fill,g_auto,w_1600,h_900/v1/blog/cover.jpg",
    );
  });

  it("uses the publication date as dateModified when never updated, and English language", () => {
    const { container } = render(<BlogPostJsonLd post={en} />);

    expect(jsonLd(container)).toMatchObject({ dateModified: "2026-12-01", inLanguage: "en" });
  });
});
