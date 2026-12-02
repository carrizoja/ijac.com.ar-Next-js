// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { About } from "./About";
import { Hero } from "./Hero";
import { OurStaff } from "./OurStaff";

/** Every element whose inline style hides it until JavaScript animates it in. */
function hiddenUntilAnimated(markup: string | Document) {
  const doc = typeof markup === "string" ? new DOMParser().parseFromString(markup, "text/html") : markup;
  return [...doc.querySelectorAll<HTMLElement>("[style]")].filter((el) =>
    /opacity:\s*0(?![.\d])/.test(el.getAttribute("style") ?? ""),
  );
}

describe("content is visible before animations run", () => {
  it("About ships no section content at opacity 0 in the static HTML", () => {
    expect(hiddenUntilAnimated(renderToStaticMarkup(<About locale="es" />))).toEqual([]);
  });

  it("About ships its real stats, not a counter stuck at zero, in the static HTML", () => {
    const markup = renderToStaticMarkup(<About locale="es" />);
    expect(markup).toContain("300+");
    expect(markup).toContain("2013");
  });

  it("OurStaff ships no section content at opacity 0 in the static HTML", () => {
    expect(hiddenUntilAnimated(renderToStaticMarkup(<OurStaff locale="es" />))).toEqual([]);
  });

  it("Hero ships its heading, logo and name visible in the static HTML", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Hero locale="es" />), "text/html");
    const hidden = hiddenUntilAnimated(doc);
    for (const selector of ["h1", "h2", "img"]) {
      const el = doc.querySelector(selector)!;
      expect(hidden.some((h) => h === el || h.contains(el))).toBe(false);
    }
  });
});
