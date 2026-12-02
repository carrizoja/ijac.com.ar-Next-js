import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe.each(["(es)/services/[slug]/page.tsx", "en/services/[slug]/page.tsx"])("%s FAQ", (page) => {
  const source = readFileSync(join(__dirname, page), "utf8");
  const item = /key=\{faq\.question\}\s+className="([^"]*)"/.exec(source)?.[1] ?? null;

  it("lists each question as flat text with a divider, not a card inside the FAQ card", () => {
    expect(item).not.toBeNull();
    expect(item).not.toMatch(/\brounded-|\bbg-|\bshadow/);
    expect(item).toMatch(/\bborder-t\b/);
    expect(item).toMatch(/dark:border-white\/10/);
  });
});
