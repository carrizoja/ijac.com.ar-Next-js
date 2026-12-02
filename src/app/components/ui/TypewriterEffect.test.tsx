// @vitest-environment jsdom
import React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const reduceMotion = vi.hoisted(() => ({ value: false }));

// Render motion elements with their initial styles; the real frame loop never ends in
// jsdom because the cursor blinks forever.
vi.mock("motion/react", () => ({
  motion: new Proxy(
    {},
    {
      get:
        (_target, tag: string) =>
        ({ children, initial, className }: { children?: React.ReactNode; initial?: React.CSSProperties; className?: string }) =>
          React.createElement(tag, { className, style: initial }, children),
    },
  ),
  useReducedMotion: () => reduceMotion.value,
  useAnimate: () => [{ current: null }, () => undefined],
  useInView: () => false,
  stagger: () => 0,
}));

import { TypewriterEffectSmooth } from "./TypewriterEffect";

const words = [{ text: "Hacemos" }, { text: "ingeniería" }];

function typedLine(container: HTMLElement) {
  return container.querySelector<HTMLElement>(".overflow-hidden")!;
}

describe("TypewriterEffectSmooth", () => {
  it("types the line out from zero width by default", () => {
    reduceMotion.value = false;
    const { container } = render(<TypewriterEffectSmooth words={words} />);

    expect(typedLine(container).style.width).toBe("0%");
  });

  it("shows the whole line at once when the visitor prefers reduced motion", () => {
    reduceMotion.value = true;
    const { container } = render(<TypewriterEffectSmooth words={words} />);

    expect(typedLine(container)).toHaveTextContent("Hacemos");
    expect(typedLine(container).style.width).toBe("fit-content");
  });
});
