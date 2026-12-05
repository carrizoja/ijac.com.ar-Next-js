import type { BlogPost, BlogPostPair } from "@/lib/blog";

/** Test-only posts shared by the blog component and route tests. */
export function makePair(overrides: { es?: Partial<BlogPost>; en?: Partial<BlogPost> } = {}): BlogPostPair {
  const common = {
    id: "wifi-oficina-caballito",
    date: "2026-12-01",
    type: "case-study" as const,
    service: "redes-wifi-cableado",
    neighborhood: "Caballito",
    cover: "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg",
  };
  const es: BlogPost = {
    ...common,
    locale: "es",
    slug: "wifi-oficina-caballito",
    title: "Red Wi-Fi para una oficina en Caballito",
    description: "Cobertura pareja en tres pisos.",
    coverAlt: "Rack de red",
    html: "<h2>El problema</h2><p>La señal no llegaba.</p>",
    ...overrides.es,
  };
  const en: BlogPost = {
    ...common,
    locale: "en",
    slug: "office-wifi-caballito",
    title: "Wi-Fi for an office in Caballito",
    description: "Even coverage across three floors.",
    coverAlt: "Network rack",
    html: "<h2>The problem</h2><p>The signal did not reach.</p>",
    ...overrides.en,
  };
  return { id: common.id, es, en };
}
