import { describe, expect, it, vi } from "vitest";

import { makePair } from "./components/blog/fixtures";

const pair = makePair();

const SITE_SHARE_IMAGE =
  "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto:best,w_1200,h_630/v1755013017/ijac/logo_ijac_pos.png";

vi.mock("@/lib/blog", () => ({
  getBlogPosts: (locale: "es" | "en") => [pair[locale]],
  getBlogPostPairs: () => [pair],
  getBlogPostBySlug: (slug: string, locale: "es" | "en") => (pair[locale].slug === slug ? pair[locale] : undefined),
  getBlogPostPair: (id: string) => (id === pair.id ? pair : undefined),
}));

const esListing = await import("./(es)/blog/page");
const enListing = await import("./en/blog/page");
const esPost = await import("./(es)/blog/[slug]/page");
const enPost = await import("./en/blog/[slug]/page");

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("blog listing routes", () => {
  it("declares Spanish listing metadata paired with English", () => {
    expect(esListing.metadata.title).toBe("Blog: casos reales y soluciones IT en Almagro y CABA");
    expect(esListing.metadata.alternates).toMatchObject({
      canonical: "https://ijac.com.ar/blog",
      languages: { en: "https://ijac.com.ar/en/blog" },
    });
  });

  it("declares English listing metadata with the brand in the title", () => {
    expect(enListing.metadata.title).toBe("Blog: real IT jobs and fixes in Buenos Aires | iJac IT Solutions");
    expect(enListing.metadata.alternates).toMatchObject({ canonical: "https://ijac.com.ar/en/blog" });
  });
});

describe("blog post routes", () => {
  it("pre-renders each language's slugs and nothing else", async () => {
    expect(await esPost.generateStaticParams()).toEqual([{ slug: "wifi-oficina-caballito" }]);
    expect(await enPost.generateStaticParams()).toEqual([{ slug: "office-wifi-caballito" }]);
    expect(esPost.dynamicParams).toBe(false);
    expect(enPost.dynamicParams).toBe(false);
  });

  it("builds Spanish post metadata as an article", async () => {
    const metadata = await esPost.generateMetadata(params("wifi-oficina-caballito"));

    expect(metadata.title).toBe(pair.es.title);
    expect(metadata.description).toBe(pair.es.description);
    expect(metadata.alternates).toEqual({
      canonical: "https://ijac.com.ar/blog/wifi-oficina-caballito",
      languages: {
        es: "https://ijac.com.ar/blog/wifi-oficina-caballito",
        en: "https://ijac.com.ar/en/blog/office-wifi-caballito",
        "x-default": "https://ijac.com.ar/blog/wifi-oficina-caballito",
      },
    });
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: "2026-12-01", locale: "es_AR" });
  });

  it("builds English post metadata with the brand in the title", async () => {
    const metadata = await enPost.generateMetadata(params("office-wifi-caballito"));

    expect(metadata.title).toBe(`${pair.en.title} | iJac IT Solutions`);
    expect(metadata.alternates).toMatchObject({ canonical: "https://ijac.com.ar/en/blog/office-wifi-caballito" });
    expect(metadata.openGraph).toMatchObject({ type: "article", locale: "en_US" });
  });

  it("adds the cover to Open Graph and modifiedTime when updated", async () => {
    pair.es.cover = "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg";
    pair.es.coverAlt = "Rack";
    pair.es.updated = "2026-12-15";
    const metadata = await esPost.generateMetadata(params("wifi-oficina-caballito"));
    delete pair.es.cover;
    delete pair.es.coverAlt;
    delete pair.es.updated;

    expect(metadata.openGraph).toMatchObject({
      modifiedTime: "2026-12-15",
      images: [{ url: "https://res.cloudinary.com/demo/image/upload/f_jpg,q_auto,c_fill,g_auto,w_1200,h_630/v1/blog/cover.jpg", width: 1200, height: 630, alt: "Rack" }],
    });
  });

  it.each([
    ["es", () => esPost, "wifi-oficina-caballito"],
    ["en", () => enPost, "office-wifi-caballito"],
  ] as const)("gives the %s post its own share card, with the site logo when there is no cover", async (locale, route, slug) => {
    const metadata = await route().generateMetadata(params(slug));

    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: pair[locale].title,
      description: pair[locale].description,
      images: [SITE_SHARE_IMAGE],
    });
    expect(metadata.openGraph).toMatchObject({ images: [{ url: SITE_SHARE_IMAGE }] });
  });

  it("uses a 1200x630 JPEG crop of the cover as the share image when set", async () => {
    pair.en.cover = "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg";
    pair.en.coverAlt = "Rack";
    const metadata = await enPost.generateMetadata(params("office-wifi-caballito"));
    delete pair.en.cover;
    delete pair.en.coverAlt;

    expect(metadata.twitter).toMatchObject({ images: ["https://res.cloudinary.com/demo/image/upload/f_jpg,q_auto,c_fill,g_auto,w_1200,h_630/v1/blog/cover.jpg"] });
  });
});
