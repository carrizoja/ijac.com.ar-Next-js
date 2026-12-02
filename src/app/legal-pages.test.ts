import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const pages = [
  "(es)/terminos-y-condiciones/page.tsx",
  "(es)/politica-de-privacidad/page.tsx",
  "en/terms-and-conditions/page.tsx",
  "en/privacy-policy/page.tsx",
];

describe.each(pages)("%s", (page) => {
  const source = readFileSync(join(__dirname, page), "utf8");

  it("keeps body text to a readable measure, with no one-word last lines", () => {
    expect(source).toContain('className="max-w-[60ch] text-pretty"');
    expect(source).not.toContain("max-w-none");
  });

  it("balances the titles and the copyright line, which wrap on phones", () => {
    const headings = [...source.matchAll(/<h[12] className="([^"]*)"/g)].map((m) => m[1]);
    expect(headings.length).toBeGreaterThan(1);
    expect(headings.filter((classes) => !classes.includes("text-balance"))).toEqual([]);
    expect(source).toContain('<p className="text-sm text-gray-500 dark:text-gray-400 text-balance">');
  });

  it("keeps headings neutral: purple stays an accent, not a heading color", () => {
    expect(source).not.toMatch(/<h[1-6] className="[^"]*text-brand-purple/);
  });

  it("never skips a heading level", () => {
    const levels = [...source.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    const skips = levels.filter((level, i) => i > 0 && level > levels[i - 1] + 1);
    expect(skips).toEqual([]);
  });
});
