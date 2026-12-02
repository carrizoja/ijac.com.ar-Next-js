// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import NotFound from "./NotFoundContent";

describe("NotFoundContent", () => {
  it("lets the heading open the message, with no label above it", () => {
    render(<NotFound />);

    const heading = screen.getByRole("heading", { level: 1, name: "Esta página salió del mapa." });
    expect(heading.previousElementSibling).toBeNull();
    expect(screen.queryByText("Destino no disponible")).not.toBeInTheDocument();
  });
});
