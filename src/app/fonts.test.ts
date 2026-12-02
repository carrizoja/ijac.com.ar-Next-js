import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const siteDocument = readFileSync(join(__dirname, "components/SiteDocument.tsx"), "utf8");
const globals = readFileSync(join(__dirname, "globals.css"), "utf8");

describe("site fonts", () => {
  it("sets body text in IBM Plex Sans and headings in Space Grotesk", () => {
    expect(siteDocument).toMatch(/path: "\.\.\/fonts\/IBMPlexSans-latin\.woff2"[^}]*\}\],\s*variable: "--font-plex-sans"/);
    expect(siteDocument).toMatch(/path: "\.\.\/fonts\/SpaceGrotesk-latin\.woff2"[^}]*\}\],\s*variable: "--font-space-grotesk"/);
    expect(globals).toContain("--font-sans: var(--font-plex-sans);");
  });

  it("no longer loads Inter", () => {
    expect(siteDocument).not.toMatch(/\bInter\b/);
    expect(globals).not.toContain("--font-inter");
  });
});

/**
 * The body and heading fonts ship with the site. Loading them through next/font/google
 * made every build download them from Google Fonts, and that download failed builds at
 * random ("next/font/google queries have exactly one entry").
 */
describe("self-hosted fonts", () => {
  it("SiteDocument loads no font from Google", () => {
    expect(siteDocument).not.toContain("next/font/google");
    expect(siteDocument).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });

  it("every font file SiteDocument names is committed", () => {
    const paths = [...siteDocument.matchAll(/path:\s*"\.\.\/(fonts\/[^"]+\.woff2)"/g)].map((m) => join(__dirname, m[1]));

    expect(paths).toHaveLength(2);
    for (const path of paths) expect(existsSync(path), path).toBe(true);
  });

  it("ships each font's license with it", () => {
    for (const license of ["fonts/IBMPlexSans-OFL.txt", "fonts/SpaceGrotesk-OFL.txt"]) {
      expect(readFileSync(join(__dirname, license), "utf8")).toContain("SIL OPEN FONT LICENSE");
    }
  });
});
