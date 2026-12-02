import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("brand font", () => {
  it("is one utility class backed by the SphereFez face", () => {
    const css = readFileSync(join(__dirname, "globals.css"), "utf8");

    expect(css).toMatch(/\.font-brand\s*\{\s*font-family:\s*'SphereFez',\s*sans-serif;\s*\}/);
  });

  it("is applied through that class, never an inline font-family", () => {
    const hero = readFileSync(join(__dirname, "components/Hero.tsx"), "utf8");

    expect(hero).toContain("font-brand");
    expect(hero).not.toMatch(/fontFamily:\s*"SphereFez/);
  });
});
