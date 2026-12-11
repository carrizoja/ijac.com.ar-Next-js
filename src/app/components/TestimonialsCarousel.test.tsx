// @vitest-environment jsdom

import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("swiper/react", () => ({
  Swiper: ({ children }: { children: React.ReactNode }) => <div data-testid="swiper">{children}</div>,
  SwiperSlide: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("swiper/modules", () => ({
  Pagination: {},
  A11y: {},
  Autoplay: {},
}));

vi.mock("swiper/css", () => ({}));
vi.mock("swiper/css/pagination", () => ({}));

import TestimonialsCarousel from "./TestimonialsCarousel";
import { testimonials } from "../../data/testimonials.js";

describe("TestimonialsCarousel", () => {
  it("puts every review in its own slide inside the Swiper", () => {
    render(<TestimonialsCarousel locale="en" />);

    expect(screen.getByTestId("swiper")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(testimonials.length);
    expect(screen.getAllByText("Google review")).toHaveLength(testimonials.length);
  });
});
