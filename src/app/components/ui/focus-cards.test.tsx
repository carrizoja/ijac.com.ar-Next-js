// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FocusCards } from "./focus-cards";

const cards = [
  {
    slug: "ciberseguridad-proteccion-datos",
    title: "Ciberseguridad y Protección de Datos para Empresas",
    src: "/security.jpg",
    desc: "Protección para equipos y redes.",
    alt: "Equipo protegido",
  },
  {
    slug: "desarrollo-web-apps",
    title: "Desarrollo de Sitios Web y Aplicaciones Móviles",
    src: "/development.jpg",
    desc: "Sitios y aplicaciones a medida.",
    alt: "Aplicación web",
  },
  {
    slug: "soporte-tecnico-pc-mac-apple",
    title: "Soporte Técnico para PC, Mac y Apple en Almagro - CABA",
    src: "/support.jpg",
    desc: "Asistencia técnica para equipos Windows y Apple.",
    alt: "Soporte técnico",
  },
  {
    slug: "redes-wifi-cableado",
    title: "Instalación de Redes WiFi y Cableado Estructurado",
    src: "/networks.jpg",
    desc: "Redes estables para oficinas, locales y hogares.",
    alt: "Redes WiFi",
  },
];

/** next/image wraps src in /_next/image?url=… under test; the site itself ships it as is. */
function imageUrl(img: HTMLElement) {
  const src = img.getAttribute("src") ?? "";
  return new URL(src, "http://localhost").searchParams.get("url") ?? src;
}

describe("FocusCards", () => {
  it("loads card images at 960px wide instead of the 1600px source size", () => {
    render(<FocusCards cards={[{ ...cards[0], src: "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto,c_limit,w_1600/v1/ijac/services/x.jpg" }]} />);

    expect(imageUrl(screen.getByRole("img"))).toBe(
      "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto,c_limit,w_960/v1/ijac/services/x.jpg",
    );
  });

  it("renders every card as a descriptive link to its service detail page", () => {
    render(<FocusCards cards={cards} />);

    for (const card of cards) {
      expect(screen.getByRole("link", { name: card.title })).toHaveAttribute(
        "href",
        `/services/${card.slug}`,
      );
    }
  });

  it("shows every service name without hover, so touch screens can read it", () => {
    render(<FocusCards cards={cards} />);

    for (const card of cards) {
      const title = screen.getByRole("heading", { level: 3, name: card.title });
      let node: HTMLElement | null = title;
      while (node) {
        expect(node).not.toHaveClass("opacity-0");
        node = node.parentElement;
      }
      expect(title).not.toHaveClass("text-transparent");
    }
  });

  it("reveals card details when the link receives keyboard focus", () => {
    render(<FocusCards cards={cards} />);

    const link = screen.getByRole("link", { name: cards[0].title });
    const details = screen.getByText(cards[0].desc).parentElement?.parentElement;

    expect(details).toHaveClass("opacity-0");
    fireEvent.focus(link);
    expect(details).toHaveClass("opacity-100");
    expect(link).toHaveClass("focus-visible:ring-4");
  });

  it("serves phones a same-origin AVIF of a card that has one, and keeps the Cloudinary image for wider screens", () => {
    render(<FocusCards cards={[{ ...cards[0], mobileSrc: "/images/services/security-720.avif" }, cards[1]]} />);

    const [withMobile, withoutMobile] = screen.getAllByRole("img");
    const picture = withMobile.parentElement!;
    expect(picture.tagName).toBe("PICTURE");
    const source = picture.querySelector("source")!;
    expect(source).toHaveAttribute("media", "(max-width: 767px)");
    expect(source).toHaveAttribute("type", "image/avif");
    expect(source).toHaveAttribute("srcset", "/images/services/security-720.avif");
    expect(picture.firstElementChild).toBe(source);
    expect(imageUrl(withMobile)).toBe("/security.jpg");

    expect(withoutMobile.closest("picture")).toBeNull();
  });
});
