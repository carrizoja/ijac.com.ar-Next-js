import { describe, expect, it } from "vitest";

import { blogContent } from "./blog";

describe("blogContent", () => {
  it("names the post types in each language", () => {
    expect(blogContent.es.typeLabel).toEqual({ "case-study": "Caso real", guide: "Guía" });
    expect(blogContent.en.typeLabel).toEqual({ "case-study": "Client job", guide: "Guide" });
  });

  it("carries the listing intro and related-posts heading", () => {
    expect(blogContent.es.intro).toBe("Casos reales y soluciones a problemas comunes, en Almagro y CABA.");
    expect(blogContent.en.intro).toBe("Real client jobs and fixes for common problems, in Almagro and Buenos Aires.");
    expect(blogContent.es.relatedHeading).toBe("Artículos relacionados");
    expect(blogContent.en.relatedHeading).toBe("Related articles");
    expect(blogContent.es.navLabel).toBe("Blog");
    expect(blogContent.en.navLabel).toBe("Blog");
  });
});
