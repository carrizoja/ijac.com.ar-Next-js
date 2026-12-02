// @vitest-environment jsdom
import type { Metadata } from "next";
import { describe, expect, it, vi } from "vitest";

import { SITE_SHARE_IMAGE_URL } from "@/i18n/seo";

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn() }) }));

/**
 * A page that sets its own openGraph or twitter block replaces the layout's wholesale,
 * images included, so each one has to carry the share image itself.
 */
const pages: [string, () => Promise<{ metadata: Metadata }>][] = [
  ["/contact/", () => import("./(es)/contact/page")],
  ["/services/", () => import("./(es)/services/page")],
  ["/blog/", () => import("./(es)/blog/page")],
  ["/en/contact/", () => import("./en/contact/page")],
  ["/en/services/", () => import("./en/services/page")],
  ["/en/blog/", () => import("./en/blog/page")],
];

describe.each(pages)("%s", (_route, load) => {
  it("shares with the site image on Open Graph and a large X card", async () => {
    const { metadata } = await load();

    expect(metadata.openGraph?.images).toEqual([
      { url: SITE_SHARE_IMAGE_URL, width: 1200, height: 630, alt: "iJac IT Solutions" },
    ]);
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", images: [SITE_SHARE_IMAGE_URL] });
  });
});
