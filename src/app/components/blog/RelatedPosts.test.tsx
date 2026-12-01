// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { makePair } from "./fixtures";
import { RelatedPosts } from "./RelatedPosts";

const { es, en } = makePair();

describe("RelatedPosts", () => {
  it("lists the service's posts under a localized heading", () => {
    render(<RelatedPosts posts={[es]} locale="es" />);

    expect(screen.getByRole("heading", { level: 2, name: "Artículos relacionados" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: es.title })).toHaveAttribute("href", "/blog/wifi-oficina-caballito");
    expect(screen.getByText("Caso real")).toBeInTheDocument();
  });

  it("links English posts under /en/blog", () => {
    render(<RelatedPosts posts={[en]} locale="en" />);

    expect(screen.getByRole("heading", { level: 2, name: "Related articles" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en.title })).toHaveAttribute("href", "/en/blog/office-wifi-caballito");
  });

  it("renders nothing without posts", () => {
    const { container } = render(<RelatedPosts posts={[]} locale="es" />);

    expect(container).toBeEmptyDOMElement();
  });
});
