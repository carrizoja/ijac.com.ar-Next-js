import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const siteDocument = readFileSync(join(__dirname, "components/SiteDocument.tsx"), "utf8");
const globals = readFileSync(join(__dirname, "globals.css"), "utf8");

describe("site fonts", () => {
  it("sets body text in IBM Plex Sans and headings in Space Grotesk", () => {
    expect(siteDocument).toMatch(/import \{[^}]*\bIBM_Plex_Sans\b[^}]*\bSpace_Grotesk\b[^}]*\} from "next\/font\/google"/);
    expect(globals).toContain("--font-sans: var(--font-plex-sans);");
  });

  it("no longer loads Inter", () => {
    expect(siteDocument).not.toMatch(/\bInter\b/);
    expect(globals).not.toContain("--font-inter");
  });
});
