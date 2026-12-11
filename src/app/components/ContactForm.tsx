"use client";

import React, { useId, useRef, useState } from "react";
import { business } from "../../data/business";
import { cn } from "../lib/utils";
import { contactContent } from "@/i18n/home/contact";
import type { Locale } from "@/i18n/routing";
import { getWhatsAppUrl } from "@/i18n/whatsapp";
import { HCAPTCHA_NORMAL_WIDTH, HCAPTCHA_SITEKEY, loadHCaptcha, type HCaptchaApi } from "@/app/lib/hcaptcha";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

type Status = "idle" | "sending" | "success" | "error" | "captcha-required";

type CaptchaState = "idle" | "loading" | "ready" | "failed";

const inputClass =
  "w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 " +
  "focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/40 transition-colors";
const labelClass = "mb-2 block text-sm font-medium text-gray-200";

async function submitToWeb3Forms(payload: Record<string, string>): Promise<boolean> {
  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: unknown };
    return result.success === true;
  } catch {
    return false;
  }
}

export function ContactForm({
  locale,
  accessKey,
  className,
}: {
  locale: Locale;
  accessKey: string;
  className?: string;
}) {
  const copy = contactContent[locale].form;
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [captchaState, setCaptchaState] = useState<CaptchaState>("idle");
  const captchaContainer = useRef<HTMLDivElement>(null);
  const captcha = useRef<{ api: HCaptchaApi; widgetId: string } | null>(null);
  const captchaToken = useRef<string | null>(null);
  const captchaRequested = useRef(false);

  // hCaptcha loads on the visitor's first interaction with the form, so pages that show the
  // form pay nothing for it until someone starts writing.
  function ensureCaptcha() {
    if (captchaRequested.current) return;
    captchaRequested.current = true;
    setCaptchaState("loading");
    loadHCaptcha()
      .then((api) => {
        const container = captchaContainer.current;
        if (!container) return;
        const widgetId = api.render(container, {
          sitekey: HCAPTCHA_SITEKEY,
          theme: "dark",
          size: container.clientWidth < HCAPTCHA_NORMAL_WIDTH ? "compact" : "normal",
          hl: locale,
          callback: (token) => {
            captchaToken.current = token;
            setStatus((current) => (current === "captcha-required" ? "idle" : current));
          },
          "expired-callback": () => {
            captchaToken.current = null;
          },
          "error-callback": () => {
            captchaToken.current = null;
          },
        });
        captcha.current = { api, widgetId };
        setCaptchaState("ready");
      })
      .catch(() => {
        // Let the next interaction try again: a network blip should not lock the form.
        captchaRequested.current = false;
        setCaptchaState("failed");
      });
  }

  /** Tokens are single-use: every send attempt needs a fresh check. */
  function resetCaptcha() {
    captchaToken.current = null;
    if (captcha.current) captcha.current.api.reset(captcha.current.widgetId);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots fill every field. Pretend it worked so they get no signal.
    if (String(data.get("botcheck") ?? "") !== "") {
      form.reset();
      setStatus("success");
      return;
    }

    if (captchaState === "failed") {
      setStatus("error");
      return;
    }
    const token = captchaToken.current;
    if (!token) {
      ensureCaptcha();
      setStatus("captcha-required");
      return;
    }

    setStatus("sending");
    const ok = await submitToWeb3Forms({
      access_key: accessKey,
      subject: copy.subject,
      from_name: `${business.name} website`,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
      "h-captcha-response": token,
    });

    resetCaptcha();
    if (ok) form.reset();
    setStatus(ok ? "success" : "error");
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={ensureCaptcha}
      onPointerDownCapture={ensureCaptcha}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "relative mx-auto mt-12 max-w-2xl rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg sm:p-8",
        className,
      )}
    >
      <h3 id={`${id}-heading`} className="mb-6 text-xl font-semibold font-heading text-white">
        {copy.heading}
      </h3>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>{copy.name}</label>
          <input id={`${id}-name`} name="name" type="text" required maxLength={100} autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>{copy.email}</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-phone`} className={labelClass}>{copy.phone}</label>
          <input id={`${id}-phone`} name="phone" type="tel" maxLength={30} autoComplete="tel" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={labelClass}>{copy.message}</label>
          <textarea id={`${id}-message`} name="message" required maxLength={2000} rows={5} className={`${inputClass} resize-y`} />
        </div>
      </div>

      {/* Honeypot: off-screen, skipped by keyboard and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {/* The space for the hCaptcha widget is reserved so nothing shifts when it loads: the
          normal widget is 303x78, the compact one (picked below 303px) is 164x144. */}
      <div className="@container mt-6">
        <div ref={captchaContainer} className="min-h-[78px] @max-[303px]:min-h-[144px]" />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-4 w-full rounded-xl bg-brand-green px-8 py-3 font-semibold text-neutral-950 shadow-lg transition-all hover:bg-brand-green-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {sending ? copy.sending : copy.submit}
      </button>

      {status === "success" && (
        <p role="status" className="mt-4 text-brand-green">
          {copy.success}
        </p>
      )}
      {status === "captcha-required" && (
        <p role="alert" className="mt-4 text-red-300">
          {copy.captchaRequired}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-4 text-red-300">
          {copy.error} {copy.errorFallback}{" "}
          <a href={getWhatsAppUrl(locale)} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            WhatsApp
          </a>{" "}
          ·{" "}
          <a href={`mailto:${business.email}`} className="underline hover:text-white">
            {business.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
