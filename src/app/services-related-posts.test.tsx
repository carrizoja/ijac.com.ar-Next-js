// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { makePair } from "./components/blog/fixtures";

const pair = makePair();

vi.mock("next/navigation", () => ({ usePathname: () => "/", notFound: () => { throw new Error("notFound"); } }));
vi.mock("@/lib/blog", () => ({
  getBlogPostsForService: (slugEs: string, locale: "es" | "en") =>
    slugEs === "redes-wifi-cableado" ? [pair[locale]] : [],
}));

const { default: SpanishServicePage } = await import("./(es)/services/[slug]/page");
const { default: EnglishServicePage } = await import("./en/services/[slug]/page");

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("related posts on service pages", () => {
  it("lists the service's posts on the Spanish page", async () => {
    render(await SpanishServicePage(params("redes-wifi-cableado")));

    expect(screen.getByRole("heading", { level: 2, name: "Artículos relacionados" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: pair.es.title })).toHaveAttribute("href", "/blog/wifi-oficina-caballito");
  });

  it("lists the service's posts on the English page", async () => {
    render(await EnglishServicePage(params("wifi-networks-structured-cabling")));

    expect(screen.getByRole("heading", { level: 2, name: "Related articles" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: pair.en.title })).toHaveAttribute(
      "href",
      "/en/blog/office-wifi-caballito",
    );
  });

  it("shows no related section for a service without posts", async () => {
    render(await SpanishServicePage(params("armado-pcs-hardware")));

    expect(screen.queryByRole("heading", { name: "Artículos relacionados" })).not.toBeInTheDocument();
  });
});
