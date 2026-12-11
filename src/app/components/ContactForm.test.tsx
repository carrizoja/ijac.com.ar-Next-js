// @vitest-environment jsdom

import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { business } from "../../data/business";
import { getWhatsAppUrl } from "@/i18n/whatsapp";
import { ContactForm } from "./ContactForm";

const hcaptcha = vi.hoisted(() => ({ load: vi.fn(), render: vi.fn(), reset: vi.fn() }));

vi.mock("@/app/lib/hcaptcha", () => ({
  HCAPTCHA_SITEKEY: "shared-sitekey",
  HCAPTCHA_NORMAL_WIDTH: 303,
  loadHCaptcha: hcaptcha.load,
}));

type CaptchaParams = {
  sitekey: string;
  size: string;
  theme: string;
  hl: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
};

function captchaParams(): CaptchaParams {
  return hcaptcha.render.mock.calls.at(-1)?.[1] as CaptchaParams;
}

async function solveCaptcha(token = "test-token") {
  await waitFor(() => expect(hcaptcha.render).toHaveBeenCalled());
  act(() => captchaParams().callback(token));
}

const ACCESS_KEY = "test-access-key";
const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function fillFields(labels: { name: string; email: string; message: string }) {
  fireEvent.focus(screen.getByLabelText(labels.name));
  fireEvent.change(screen.getByLabelText(labels.name), { target: { value: "Ana Pérez" } });
  fireEvent.change(screen.getByLabelText(labels.email), { target: { value: "ana@example.com" } });
  fireEvent.change(screen.getByLabelText(labels.message), { target: { value: "Necesito soporte." } });
}

/** Fills the required fields and solves the captcha, as a visitor would before sending. */
async function fillRequired(labels: { name: string; email: string; message: string }) {
  fillFields(labels);
  await solveCaptcha();
}

const esLabels = { name: "Nombre", email: "Email", message: "Mensaje" };

beforeEach(() => {
  hcaptcha.render.mockReset().mockReturnValue("widget-1");
  hcaptcha.reset.mockReset();
  hcaptcha.load.mockReset().mockResolvedValue({ render: hcaptcha.render, reset: hcaptcha.reset });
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

    await fillRequired(esLabels);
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
      "h-captcha-response": "test-token",
    });
  });

  it("disables the button while sending, then thanks the visitor and clears the fields", async () => {
    let resolve!: (value: Response) => void;
    fetchMock.mockReturnValue(new Promise<Response>((r) => (resolve = r)));
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    await fillRequired(esLabels);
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

    await fillRequired(esLabels);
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

    fillFields(esLabels);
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

    await fillRequired({ name: "Name", email: "Email", message: "Message" });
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

    await fillRequired({ name: "Name", email: "Email", message: "Message" });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't send your message.");
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", getWhatsAppUrl("en"));
  });
});

describe("ContactForm hCaptcha", () => {
  it("loads hCaptcha only once the visitor starts using the form, as a dark widget in the page language", async () => {
    render(<ContactForm locale="en" accessKey={ACCESS_KEY} />);
    expect(hcaptcha.load).not.toHaveBeenCalled();

    fireEvent.focus(screen.getByLabelText("Name"));
    fireEvent.focus(screen.getByLabelText("Email"));

    await waitFor(() => expect(hcaptcha.render).toHaveBeenCalledTimes(1));
    expect(hcaptcha.load).toHaveBeenCalledTimes(1);
    expect(captchaParams()).toMatchObject({ sitekey: "shared-sitekey", theme: "dark", hl: "en" });
  });

  it.each([
    [480, "normal"],
    [229, "compact"],
  ])("renders a widget that fits a %ipx-wide form as %s", async (width, size) => {
    const clientWidth = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(width);
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fireEvent.focus(screen.getByLabelText("Nombre"));

    await waitFor(() => expect(hcaptcha.render).toHaveBeenCalled());
    expect(captchaParams().size).toBe(size);
    clientWidth.mockRestore();
  });

  it("sends nothing and asks for the check when the captcha is not solved", async () => {
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillFields(esLabels);
    await waitFor(() => expect(hcaptcha.render).toHaveBeenCalled());
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Completá la verificación de seguridad antes de enviar.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("asks for the check again once the solved captcha expires", async () => {
    render(<ContactForm locale="en" accessKey={ACCESS_KEY} />);

    await fillRequired({ name: "Name", email: "Email", message: "Message" });
    act(() => captchaParams()["expired-callback"]());
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Please complete the security check before sending.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("resets the widget after a send, so the next message needs a fresh check", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ success: true }));
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    await fillRequired(esLabels);
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    await screen.findByRole("status");
    expect(hcaptcha.reset).toHaveBeenCalledWith("widget-1");

    fillFields(esLabels);
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Completá la verificación de seguridad");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("tries loading hCaptcha again on the next interaction after a failed load", async () => {
    hcaptcha.load.mockRejectedValueOnce(new Error("network blip"));
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillFields(esLabels);
    await waitFor(() => expect(hcaptcha.load).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos enviar tu mensaje.");

    fireEvent.focus(screen.getByLabelText("Mensaje"));
    await waitFor(() => expect(hcaptcha.render).toHaveBeenCalledTimes(1));
    expect(hcaptcha.load).toHaveBeenCalledTimes(2);
  });

  it("offers WhatsApp and email when hCaptcha cannot load", async () => {
    hcaptcha.load.mockRejectedValue(new Error("blocked"));
    render(<ContactForm locale="es" accessKey={ACCESS_KEY} />);

    fillFields(esLabels);
    await waitFor(() => expect(hcaptcha.load).toHaveBeenCalled());
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos enviar tu mensaje.");
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", getWhatsAppUrl("es"));
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
