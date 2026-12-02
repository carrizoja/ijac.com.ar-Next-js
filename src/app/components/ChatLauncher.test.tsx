// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({ pathname: "/" }));
const chatModule = vi.hoisted(() => ({ loaded: false }));

vi.mock("next/navigation", () => ({ usePathname: () => navigation.pathname }));

vi.mock("./AIChat", () => {
  chatModule.loaded = true;
  return {
    AIChat: ({ initialOpen }: { initialOpen?: boolean }) => (
      <div data-testid="ai-chat" data-initial-open={String(initialOpen)} />
    ),
  };
});

import { ChatLauncher } from "./ChatLauncher";

describe("ChatLauncher", () => {
  it("shows a localized launcher without loading the chat widget", () => {
    navigation.pathname = "/en/";
    render(<ChatLauncher />);

    const launcher = screen.getByRole("button", { name: "Open virtual assistant chat" });
    expect(launcher).toHaveAttribute("aria-expanded", "false");
    expect(chatModule.loaded).toBe(false);
    expect(screen.queryByTestId("ai-chat")).toBeNull();
  });

  it("starts loading the widget on hover or focus, before the click", async () => {
    navigation.pathname = "/";
    render(<ChatLauncher />);

    fireEvent.pointerEnter(screen.getByRole("button", { name: "Abrir chat de asistente virtual" }));

    await vi.waitFor(() => expect(chatModule.loaded).toBe(true));
    expect(screen.queryByTestId("ai-chat")).toBeNull();
  });

  it("replaces itself with the widget, already open, on click", async () => {
    navigation.pathname = "/";
    render(<ChatLauncher />);

    await userEvent.click(screen.getByRole("button", { name: "Abrir chat de asistente virtual" }));

    expect(await screen.findByTestId("ai-chat")).toHaveAttribute("data-initial-open", "true");
    expect(screen.queryByRole("button", { name: "Abrir chat de asistente virtual" })).toBeNull();
  });

  it("is what SiteDocument mounts, so no page imports the widget up front", () => {
    const source = readFileSync(join(__dirname, "SiteDocument.tsx"), "utf8");

    expect(source).toContain("<ChatLauncher />");
    expect(source).not.toMatch(/from "\.\/AIChat"/);
  });
});
