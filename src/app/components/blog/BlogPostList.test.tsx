// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BlogPostList } from "./BlogPostList";
import { makePair } from "./fixtures";

const first = makePair();
const second = makePair({
  es: { id: "pc-lenta", slug: "pc-lenta", title: "Por qué la PC se pone lenta", type: "guide", service: "soporte-tecnico-pc-mac-apple", neighborhood: undefined, date: "2026-11-20" },
  en: { id: "pc-lenta", slug: "slow-pc", title: "Why your PC gets slow", type: "guide", service: "soporte-tecnico-pc-mac-apple", neighborhood: undefined, date: "2026-11-20" },
});

describe("BlogPostList", () => {
  it("lists Spanish posts in the given order with their details", () => {
    render(<BlogPostList posts={[first.es, second.es]} locale="es" />);

    const items = screen.getAllByRole("article");
    expect(items.map((item) => within(item).getByRole("heading").textContent)).toEqual([
      "Red Wi-Fi para una oficina en Caballito",
      "Por qué la PC se pone lenta",
    ]);
    const firstItem = within(items[0]);
    expect(firstItem.getByRole("link", { name: "Red Wi-Fi para una oficina en Caballito" })).toHaveAttribute(
      "href",
      "/blog/wifi-oficina-caballito",
    );
    expect(firstItem.getByText("Caso real")).toBeInTheDocument();
    expect(firstItem.getByText("1 de diciembre de 2026")).toBeInTheDocument();
    expect(firstItem.getByText("Caballito")).toBeInTheDocument();
    expect(firstItem.getByText("Cobertura pareja en tres pisos.")).toBeInTheDocument();
    expect(firstItem.getByText("Redes WiFi y Cableado Estructurado", { exact: false })).toBeInTheDocument();
    expect(within(items[1]).getByText("Guía")).toBeInTheDocument();
    expect(within(items[1]).queryByText("Caballito")).not.toBeInTheDocument();
  });

  it("links English posts under /en/blog with English labels and dates", () => {
    render(<BlogPostList posts={[first.en]} locale="en" />);

    expect(screen.getByRole("link", { name: "Wi-Fi for an office in Caballito" })).toHaveAttribute(
      "href",
      "/en/blog/office-wifi-caballito",
    );
    expect(screen.getByText("Client job")).toBeInTheDocument();
    expect(screen.getByText("December 1, 2026")).toBeInTheDocument();
  });
});
