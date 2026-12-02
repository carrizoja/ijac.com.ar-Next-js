import { describe, expect, it } from "vitest";

import { coverImageUrl, coverShareUrl, isResizableCover } from "./cover";

const base = "https://res.cloudinary.com/demo/image/upload";
const crop = "f_auto,q_auto,c_fill,g_auto,w_1600,h_900";
const share = "f_jpg,q_auto,c_fill,g_auto,w_1200,h_630";

describe("blog cover crops", () => {
  it("crops a plain upload URL", () => {
    expect(coverImageUrl(`${base}/v1/blog/cover.jpg`)).toBe(`${base}/${crop}/v1/blog/cover.jpg`);
    expect(coverShareUrl(`${base}/v1/blog/cover.jpg`)).toBe(`${base}/${share}/v1/blog/cover.jpg`);
  });

  it("keeps a rotation in the cover URL and crops after it", () => {
    const rotated = `${base}/a_-90/v1/blog/cover.jpg`;

    expect(coverImageUrl(rotated)).toBe(`${base}/a_-90/${crop}/v1/blog/cover.jpg`);
    expect(coverShareUrl(rotated)).toBe(`${base}/a_-90/${share}/v1/blog/cover.jpg`);
    expect(isResizableCover(rotated)).toBe(true);
  });


  it("leaves a URL it cannot resize unchanged", () => {
    expect(coverImageUrl("https://example.com/cover.jpg")).toBe("https://example.com/cover.jpg");
    expect(isResizableCover("https://example.com/cover.jpg")).toBe(false);
  });
});
