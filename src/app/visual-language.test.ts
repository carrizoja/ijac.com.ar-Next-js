import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The site speaks the logo's palette: green for actions, purple as the one accent,
 * neutrals for everything else, flat surfaces. These checks keep the louder
 * effects it replaced from creeping back in.
 */
const root = join(__dirname);

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx|css)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

const files = sourceFiles(root).map((path) => ({ path: relative(root, path), text: readFileSync(path, "utf8") }));

function offenders(pattern: RegExp) {
  return files.filter(({ text }) => pattern.test(text)).map(({ path }) => path);
}

describe("visual language", () => {
  it("never colors text with a gradient", () => {
    expect(offenders(/bg-clip-text/)).toEqual([]);
  });

  it("uses no cyan, sky or teal outside the logo palette", () => {
    expect(offenders(/\b(?:[a-z]+:)*(?:text|bg|border|from|via|to|ring|shadow)-(?:cyan|sky|teal)-/)).toEqual([]);
  });

  it("has no blue, indigo, violet, purple or pink gradients", () => {
    expect(offenders(/\b(?:[a-z]+:)*(?:from|via|to)-(?:blue|indigo|violet|purple|pink)-/)).toEqual([]);
  });

  it("uses no blue or violet: links take the brand link green, accents the brand purple", () => {
    expect(offenders(/\b(?:[a-z-]+:)*(?:text|bg|border|ring|from|via|to|decoration|outline)-(?:blue|violet|indigo)-\d/)).toEqual([]);
  });

  it("uses only the logo green: no Tailwind green, emerald, teal or lime shades", () => {
    expect(offenders(/\b(?:[a-z-]+:)*(?:text|bg|border|ring|from|via|to|decoration|outline)-(?:green|emerald|teal|lime)-\d/)).toEqual([]);
  });

  it("has no zero-offset glows", () => {
    expect(offenders(/shadow-\[0_0_/)).toEqual([]);
  });

  it("has no decorative grid or dot-pattern backgrounds", () => {
    expect(offenders(/\[background-size:|backgroundSize: '\d+px|pattern-circle|animate-gradient-shift/)).toEqual([]);
  });
});
