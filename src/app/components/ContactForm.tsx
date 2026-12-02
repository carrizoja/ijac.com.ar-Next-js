"use client";

import React, { useId, useState } from "react";
import { business } from "../../data/business";
import { cn } from "../lib/utils";
import { contactContent } from "@/i18n/home/contact";
import type { Locale } from "@/i18n/routing";
import { getWhatsAppUrl } from "@/i18n/whatsapp";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 " +
  "focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40 transition-colors";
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

    setStatus("sending");
    const ok = await submitToWeb3Forms({
      access_key: accessKey,
      subject: copy.subject,
      from_name: `${business.name} website`,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
    });

    if (ok) form.reset();
    setStatus(ok ? "success" : "error");
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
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

      <button
        type="submit"
        disabled={sending}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-3 font-semibold text-neutral-950 shadow-lg transition-all hover:from-green-400 hover:to-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {sending ? copy.sending : copy.submit}
      </button>

      {status === "success" && (
        <p role="status" className="mt-4 text-green-300">
          {copy.success}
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
