// @vitest-environment jsdom

import React from "react";
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./TestimonialsCarousel", () => ({
  default: () => <div data-testid="testimonials-carousel" />,
}));

import Testimonials from "./Testimonials";

/** next/image wraps src in /_next/image?url=… under test; the site itself ships it as is. */
function imageUrl(img: HTMLElement) {
  const src = img.getAttribute("src") ?? "";
  return new URL(src, "http://localhost").searchParams.get("url") ?? src;
}

/** An IntersectionObserver that never reports the section in view: the static markup stays. */
function stubIdleIntersectionObserver() {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
}

describe("Testimonials static markup", () => {
  beforeEach(stubIdleIntersectionObserver);
  afterEach(() => vi.unstubAllGlobals());

  it("loads reviewer photos at avatar size", () => {
    const { container } = render(<Testimonials />);

    const photos = [...container.querySelectorAll("img")].filter((img) => imageUrl(img).includes("res.cloudinary.com"));
    expect(photos.length).toBeGreaterThan(0);
    for (const img of photos) {
      expect(imageUrl(img)).toContain("/image/upload/f_auto,q_auto,c_fill,g_face,w_128,h_128/");
    }
  });

  it("renders the Spanish heading by default", () => {
    render(<Testimonials />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Lo que dicen nuestros clientes" }),
    ).toBeInTheDocument();
  });

  it("localizes the heading for English while leaving quoted reviews untouched", () => {
    render(<Testimonials locale="en" />);

    expect(
      screen.getByRole("heading", { level: 2, name: "What our clients say" }),
    ).toBeInTheDocument();
  });

  it("keeps the review chrome in Spanish by default", () => {
    render(<Testimonials />);

    expect(screen.getAllByText("Reseña de Google").length).toBeGreaterThan(0);
    expect(
      screen.getByLabelText(
        "Ver la reseña de Teresa Mazzinghi en Google (se abre en una pestaña nueva)",
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByLabelText("5 de 5 estrellas").length).toBeGreaterThan(0);
  });

  it("localizes the review chrome for English", () => {
    render(<Testimonials locale="en" />);

    expect(screen.getAllByText("Google review").length).toBeGreaterThan(0);
    expect(
      screen.getByLabelText(
        "View Teresa Mazzinghi's review on Google (opens in a new tab)",
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByLabelText("5 out of 5 stars").length).toBeGreaterThan(0);
    expect(screen.queryByText(/Reseña de/)).not.toBeInTheDocument();
  });

  it("shows each review's month and year in Spanish, as a machine-readable date", () => {
    const { container } = render(<Testimonials />);

    const dates = [...container.querySelectorAll("time")].map((t) => [
      t.getAttribute("dateTime"),
      t.textContent,
    ]);
    expect(dates).toEqual([
      ["2026-08", "agosto de 2026"],
      ["2026-07", "julio de 2026"],
      ["2026-03", "marzo de 2026"],
      ["2026-01", "enero de 2026"],
    ]);
    expect(container.textContent).not.toMatch(/weeks? ago|semanas?/);
  });

  it("shows each review's month and year in English", () => {
    const { container } = render(<Testimonials locale="en" />);

    expect([...container.querySelectorAll("time")].map((t) => t.textContent)).toEqual([
      "August 2026",
      "July 2026",
      "March 2026",
      "January 2026",
    ]);
    expect(container.textContent).not.toMatch(/weeks? ago/);
  });
});

describe("Testimonials carousel loading", () => {
  let observed: Element | null = null;
  let notify: ((entries: Partial<IntersectionObserverEntry>[]) => void) | null = null;
  const disconnect = vi.fn();

  function stubIntersectionObserver() {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
          notify = callback;
        }
        observe(target: Element) {
          observed = target;
        }
        disconnect = disconnect;
      },
    );
  }

  afterEach(() => {
    vi.unstubAllGlobals();
    observed = null;
    notify = null;
    disconnect.mockClear();
  });

  it("shows the first review statically and holds back the carousel until the section nears the viewport", async () => {
    stubIntersectionObserver();
    render(<Testimonials />);

    expect(screen.queryByTestId("testimonials-carousel")).not.toBeInTheDocument();
    expect(observed).not.toBeNull();
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);

    await act(async () => {
      notify?.([{ isIntersecting: false }]);
    });
    expect(screen.queryByTestId("testimonials-carousel")).not.toBeInTheDocument();

    await act(async () => {
      notify?.([{ isIntersecting: true }]);
    });
    expect(await screen.findByTestId("testimonials-carousel")).toBeInTheDocument();
    expect(disconnect).toHaveBeenCalled();
  });

  it("keeps the static first review when the browser has no IntersectionObserver", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<Testimonials />);

    expect(screen.queryByTestId("testimonials-carousel")).not.toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
