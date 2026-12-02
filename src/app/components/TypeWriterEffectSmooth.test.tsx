// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

const received = vi.hoisted(() => ({ words: [] as { text: string; className?: string }[] }));

vi.mock("../components/ui/TypewriterEffect", () => ({
  TypewriterEffectSmooth: ({ words }: { words: { text: string; className?: string }[] }) => {
    received.words = words;
    return null;
  },
}));

import { TypewriterEffectSmoothDemo } from "./TypeWriterEffectSmooth";

describe("TypewriterEffectSmoothDemo", () => {
  it("highlights the last word in the brand purple, which passes AA in both themes", () => {
    render(<TypewriterEffectSmoothDemo words={["Hacemos", "ingeniería", "inteligente."]} />);

    expect(received.words.map((w) => w.className)).toEqual([
      undefined,
      undefined,
      "text-brand-purple dark:text-brand-purple-light",
    ]);
  });

  it("draws the typing cursor in the brand purple too", () => {
    const source = readFileSync(join(__dirname, "ui/TypewriterEffect.tsx"), "utf8");

    expect(source).not.toMatch(/bg-blue-/);
    expect(source.match(/bg-brand-purple dark:bg-brand-purple-light/g)).toHaveLength(2);
  });
});
