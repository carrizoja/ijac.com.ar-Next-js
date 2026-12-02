// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { business } from "../../data/business";
import { RemoteSupportBanner } from "./RemoteSupportBanner";

const bookingUrl = vi.hoisted(() => ({ value: "" }));

vi.mock("../../data/business", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../data/business")>();
  return {
    ...actual,
    business: {
      ...actual.business,
      get remoteSupportBookingUrl() {
        return bookingUrl.value;
      },
    },
  };
});

afterEach(() => {
  bookingUrl.value = "";
});

describe("RemoteSupportBanner", () => {
  it("lets the heading open the banner, with no label above it", () => {
    render(<RemoteSupportBanner />);

    expect(screen.getByRole("heading", { level: 2 }).previousElementSibling).toBeNull();
  });

  it("communicates professional TeamViewer support with broad availability", () => {
    render(<RemoteSupportBanner />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Asistencia remota con TeamViewer, estés donde estés/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/licencias profesionales de TeamViewer/i)).toBeInTheDocument();
    expect(screen.getByText(/sin importar la ciudad o el país/i)).toBeInTheDocument();
  });

  it("shows the TeamViewer illustration as an optimized, decorative Cloudinary image", () => {
    const { container } = render(<RemoteSupportBanner />);

    const image = container.querySelector("img");
    expect(image).not.toBeNull();
    expect(image).toHaveAttribute(
      "src",
      "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto,w_960/v1789576479/ijac/teamviewer_jnywg9.png",
    );
    expect(image).toHaveAttribute("alt", "");
    expect(image).toHaveAttribute("width", "1672");
    expect(image).toHaveAttribute("height", "941");
    expect(container.querySelector("svg")).toBeNull();
  });

  it("links the support CTA to the established WhatsApp destination", () => {
    render(<RemoteSupportBanner />);

    const cta = screen.getByRole("link", { name: /consultar soporte remoto/i });
    expect(cta).toHaveAttribute("href", business.whatsappUrl);
    expect(cta).toHaveAttribute("target", "_blank");
    expect(cta).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("offers a booking link next to WhatsApp when a booking page is set", () => {
    bookingUrl.value = "https://calendar.app.google/example";
    render(<RemoteSupportBanner />);

    const booking = screen.getByRole("link", { name: "Reservar una sesión" });
    expect(booking).toHaveAttribute("href", "https://calendar.app.google/example");
    expect(booking).toHaveAttribute("target", "_blank");
    expect(booking).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("link", { name: /consultar soporte remoto/i })).toHaveAttribute(
      "href",
      business.whatsappUrl,
    );
  });

  it("labels the booking link in English on English pages", () => {
    bookingUrl.value = "https://calendar.app.google/example";
    render(<RemoteSupportBanner locale="en" />);

    expect(screen.getByRole("link", { name: "Book a session" })).toHaveAttribute(
      "href",
      "https://calendar.app.google/example",
    );
  });

  it("shows no booking link while no booking page is set", () => {
    render(<RemoteSupportBanner />);

    expect(screen.queryByRole("link", { name: "Reservar una sesión" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
