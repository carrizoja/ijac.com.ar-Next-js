// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type HCaptchaWindow = Window & { hcaptcha?: unknown; __hcaptchaOnload?: () => void };

async function freshModule() {
  vi.resetModules();
  return import("./hcaptcha");
}

function scripts() {
  return [...document.querySelectorAll<HTMLScriptElement>('script[src^="https://js.hcaptcha.com/"]')];
}

beforeEach(() => {
  document.head.innerHTML = "";
  delete (window as HCaptchaWindow).hcaptcha;
});

afterEach(() => {
  delete (window as HCaptchaWindow).__hcaptchaOnload;
});

describe("loadHCaptcha", () => {
  it("uses Web3Forms' shared sitekey", async () => {
    const { HCAPTCHA_SITEKEY } = await freshModule();
    expect(HCAPTCHA_SITEKEY).toBe("50b2fe65-b00b-4b9e-ad62-3ba471098be2");
  });

  it("injects the hCaptcha script once, in explicit-render mode, and resolves with its API", async () => {
    const { loadHCaptcha } = await freshModule();

    const first = loadHCaptcha();
    const second = loadHCaptcha();
    expect(scripts()).toHaveLength(1);
    const src = new URL(scripts()[0].src);
    expect(src.origin + src.pathname).toBe("https://js.hcaptcha.com/1/api.js");
    expect(src.searchParams.get("render")).toBe("explicit");
    expect(src.searchParams.get("recaptchacompat")).toBe("off");
    expect(src.searchParams.get("onload")).toBe("__hcaptchaOnload");

    const api = { render: vi.fn(), reset: vi.fn() };
    (window as HCaptchaWindow).hcaptcha = api;
    (window as HCaptchaWindow).__hcaptchaOnload?.();

    await expect(first).resolves.toBe(api);
    await expect(second).resolves.toBe(api);
  });

  it("rejects when the script fails to load, and tries again on the next call", async () => {
    const { loadHCaptcha } = await freshModule();

    const failed = loadHCaptcha();
    scripts()[0].dispatchEvent(new Event("error"));
    await expect(failed).rejects.toThrow();
    expect(scripts()).toHaveLength(0);

    void loadHCaptcha().catch(() => {});
    expect(scripts()).toHaveLength(1);
  });

  it("tries again on the next call when the script loads without its API", async () => {
    const { loadHCaptcha } = await freshModule();

    const failed = loadHCaptcha();
    (window as HCaptchaWindow).__hcaptchaOnload?.();
    await expect(failed).rejects.toThrow();

    const api = { render: vi.fn(), reset: vi.fn() };
    (window as HCaptchaWindow).hcaptcha = api;
    await expect(loadHCaptcha()).resolves.toBe(api);
  });
});
