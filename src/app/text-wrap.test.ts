import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(__dirname, "globals.css"), "utf8");
const base = /@layer base\s*\{([\s\S]*?)\n\}/.exec(css)?.[1] ?? "";

describe("site-wide text wrapping", () => {
  it("balances every heading so none ends on one short word", () => {
    expect(base).toMatch(/h1,\s*h2,\s*h3,\s*h4\s*\{\s*text-wrap:\s*balance;\s*\}/);
  });

  it("wraps body copy with pretty, which pulls a lone last word back up", () => {
    expect(base).toMatch(/p,\s*li,\s*dd,\s*blockquote\s*\{\s*text-wrap:\s*pretty;\s*\}/);
  });
});
