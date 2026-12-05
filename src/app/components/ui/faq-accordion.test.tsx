// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FaqAccordion } from "./faq-accordion";

const items = [
  { question: "¿Dónde están?", answer: "En Colombres 195, Almagro." },
  { question: "¿Atienden remoto?", answer: "Sí, por TeamViewer." },
];

function itemFor(question: string) {
  return screen.getByText(question).closest("details")!;
}

describe("FaqAccordion", () => {
  it("shows each question as the toggle of its own collapsed item, with the answer in the HTML", () => {
    render(<FaqAccordion items={items} />);

    for (const faq of items) {
      const details = itemFor(faq.question);
      expect(details).not.toBeNull();
      expect(details).not.toHaveAttribute("open");
      expect(screen.getByText(faq.question).closest("summary")?.parentElement).toBe(details);
      // Still in the document while closed, so Google and find-in-page see it.
      expect(details).toContainElement(screen.getByText(faq.answer));
    }
  });

  it("opens an item when its question is clicked, without closing the others", () => {
    render(<FaqAccordion items={items} />);

    fireEvent.click(screen.getByText(items[0].question));
    fireEvent.click(screen.getByText(items[1].question));

    expect(itemFor(items[0].question)).toHaveAttribute("open");
    expect(itemFor(items[1].question)).toHaveAttribute("open");
    for (const faq of items) expect(itemFor(faq.question)).not.toHaveAttribute("name");
  });

  it("puts a decorative chevron before the question text", () => {
    render(<FaqAccordion items={items} />);

    const summary = screen.getByText(items[0].question).closest("summary")!;
    const icon = summary.querySelector("svg")!;
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(summary.firstElementChild).toBe(icon);
  });

  it("draws divided items as flat rows, not cards, so they can sit inside a card", () => {
    render(<FaqAccordion items={items} />);

    const details = itemFor(items[0].question);
    expect(details).toHaveClass("border-t", "dark:border-white/10");
    expect(details.className).not.toMatch(/\brounded-|\bbg-|\bshadow/);
  });

  it("draws the cards variant as bordered, rounded items", () => {
    render(<FaqAccordion items={items} variant="cards" />);

    expect(itemFor(items[0].question)).toHaveClass("rounded-lg", "border");
  });
});
