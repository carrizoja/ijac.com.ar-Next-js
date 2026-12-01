// @vitest-environment jsdom

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { business } from "../../data/business";
import { getWhatsAppUrl } from "@/i18n/whatsapp";
import { ContactForm } from "./ContactForm";

const ACCESS_KEY = "test-access-key";
const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function fillRequired(labels: { name: string; email: string; message: string }) {
  fireEvent.change(screen.getByLabelText(labels.name), { target: { value: "Ana Pérez" } });
  fireEvent.change(screen.getByLabelText(labels.email), { target: { value: "ana@example.com" } });
  fireEvent.change(screen.getByLabelText(labels.message), { target: { value: "Necesito soporte." } });
}

const esLabels = { name: "Nombre", email: "Email", message: "Mensaje" };

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("posts the submission as JSON to Web3Forms with the access key and a Spanish subject", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ success: true }));
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillRequired(esLabels);
    fireEvent.change(screen.getByLabelText("Teléfono (opcional)"), { target: { value: "1130862409" } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({
      "Content-Type": "application/json",
      Accept: "application/json",
    });
    expect(JSON.parse(init.body)).toEqual({
      access_key: ACCESS_KEY,
      subject: "Nuevo contacto desde ijac.com.ar (ES)",
      from_name: "iJac IT Solutions website",
      name: "Ana Pérez",
      email: "ana@example.com",
      phone: "1130862409",
      message: "Necesito soporte.",
    });
  });

  it("disables the button while sending, then thanks the visitor and clears the fields", async () => {
    let resolve!: (value: Response) => void;
    fetchMock.mockReturnValue(new Promise<Response>((r) => (resolve = r)));
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillRequired(esLabels);
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    const sending = await screen.findByRole("button", { name: "Enviando…" });
    expect(sending).toBeDisabled();

    resolve(jsonResponse({ success: true }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "¡Gracias! Recibimos tu mensaje y te responderemos a la brevedad.",
    );
    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Mensaje")).toHaveValue("");
    expect(screen.getByRole("button", { name: "Enviar mensaje" })).toBeEnabled();
  });

  it.each([
    ["a network error", () => fetchMock.mockRejectedValue(new TypeError("Failed to fetch"))],
    ["a non-2xx status", () => fetchMock.mockResolvedValue(jsonResponse({ success: false }, 429))],
    ["success: false", () => fetchMock.mockResolvedValue(jsonResponse({ success: false }))],
  ])("shows an alert with WhatsApp and email fallbacks and keeps the values on %s", async (_case, arrange) => {
    arrange();
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillRequired(esLabels);
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("No pudimos enviar tu mensaje.");
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", getWhatsAppUrl("es"));
    expect(screen.getByRole("link", { name: business.email })).toHaveAttribute(
      "href",
      `mailto:${business.email}`,
    );
    expect(screen.getByLabelText("Nombre")).toHaveValue("Ana Pérez");
    expect(screen.getByLabelText("Mensaje")).toHaveValue("Necesito soporte.");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("sends nothing and shows success when the honeypot is filled", async () => {
    const { container } = render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillRequired(esLabels);
    const honeypot = container.querySelector('input[name="botcheck"]') as HTMLInputElement;
    expect(honeypot).not.toBeNull();
    fireEvent.change(honeypot, { target: { value: "spam" } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(await screen.findByRole("status")).toHaveTextContent("¡Gracias!");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("enforces required fields, email type and length limits natively", () => {
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    expect(screen.getByLabelText("Nombre")).toBeRequired();
    expect(screen.getByLabelText("Nombre")).toHaveAttribute("maxLength", "100");
    expect(screen.getByLabelText("Email")).toBeRequired();
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Email")).toHaveAttribute("maxLength", "254");
    expect(screen.getByLabelText("Teléfono (opcional)")).not.toBeRequired();
    expect(screen.getByLabelText("Teléfono (opcional)")).toHaveAttribute("maxLength", "30");
    expect(screen.getByLabelText("Mensaje")).toBeRequired();
    expect(screen.getByLabelText("Mensaje")).toHaveAttribute("maxLength", "2000");
  });

  it("renders English copy and an English subject on /en", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ success: true }));
    render(<ContactForm locale="en" accessKey={ACCESS_KEY} />);

    fillRequired({ name: "Name", email: "Email", message: "Message" });
    expect(screen.getByLabelText("Phone (optional)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thank you! We received your message and will reply shortly.",
    );
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).subject).toBe(
      "Nuevo contacto desde ijac.com.ar (EN)",
    );
  });

  it("shows the English failure alert with the English WhatsApp link", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    render(<ContactForm locale="en" accessKey={ACCESS_KEY} />);

    fillRequired({ name: "Name", email: "Email", message: "Message" });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't send your message.");
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", getWhatsAppUrl("en"));
  });
});
