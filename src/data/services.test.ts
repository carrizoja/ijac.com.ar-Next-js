import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { getFeaturedServices, services } from "./services";

describe("service images", () => {
  it.each(services.map((service) => [service.slug, service.src]))(
    "serves %s through Cloudinary with automatic format, quality and a width cap",
    (_slug, src) => {
      expect(src).toMatch(
        /^https:\/\/res\.cloudinary\.com\/dovghglgj\/image\/upload\/f_auto,q_auto,c_limit,w_1600\/v\d+\//,
      );
    },
  );
});

describe("first home service card on phones", () => {
  // It is the mobile LCP element: a same-origin file avoids opening a
  // connection to Cloudinary before the largest paint.
  it("has a same-origin AVIF that exists in public/", () => {
    const [first] = getFeaturedServices();

    expect(first.mobileSrc).toMatch(/^\/images\/services\/[a-z0-9-]+\.avif$/);
    expect(existsSync(path.join(process.cwd(), "public", first.mobileSrc ?? ""))).toBe(true);
  });
});
