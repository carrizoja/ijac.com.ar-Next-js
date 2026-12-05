import { describe, expect, it } from "vitest";

import { createBlogIndex } from "./index";
import type { BlogPost, BlogPostPair } from "./load";

function pair(id: string, service: string, slugEs: string, slugEn: string): BlogPostPair {
  const common = { id, title: id, description: id, date: "2026-12-01", type: "guide" as const, service, html: "", cover: "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg", coverAlt: "Rack" };
  const es: BlogPost = { ...common, locale: "es", slug: slugEs };
  const en: BlogPost = { ...common, locale: "en", slug: slugEn };
  return { id, es, en };
}

const pairs = [
  pair("wifi", "redes-wifi-cableado", "wifi-es", "wifi-en"),
  pair("pc-lenta", "soporte-tecnico-pc-mac-apple", "pc-lenta", "slow-pc"),
  pair("wifi-2", "redes-wifi-cableado", "wifi-2-es", "wifi-2-en"),
];

describe("createBlogIndex", () => {
  const blog = createBlogIndex(pairs);

  it("lists one language's posts in the given order", () => {
    expect(blog.getBlogPosts("en").map((post) => post.slug)).toEqual(["wifi-en", "slow-pc", "wifi-2-en"]);
  });

  it("finds a post by its slug in that language only", () => {
    expect(blog.getBlogPostBySlug("slow-pc", "en")?.id).toBe("pc-lenta");
    expect(blog.getBlogPostBySlug("slow-pc", "es")).toBeUndefined();
  });

  it("finds a pair by id", () => {
    expect(blog.getBlogPostPair("wifi")?.en.slug).toBe("wifi-en");
    expect(blog.getBlogPostPair("nope")).toBeUndefined();
  });

  it("lists a service's posts in that language", () => {
    expect(blog.getBlogPostsForService("redes-wifi-cableado", "es").map((post) => post.slug)).toEqual([
      "wifi-es",
      "wifi-2-es",
    ]);
    expect(blog.getBlogPostsForService("diseno-ux-ui", "es")).toEqual([]);
  });

  it("exposes the pairs", () => {
    expect(blog.getBlogPostPairs()).toBe(pairs);
  });
});
