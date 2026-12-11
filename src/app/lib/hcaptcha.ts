/**
 * Loads hCaptcha on demand for the contact form. Web3Forms' free plan verifies tokens issued
 * for its shared sitekey, so the site needs no hCaptcha account of its own.
 * Docs: https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha
 */
export const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

/** Width of hCaptcha's normal (checkbox) widget; narrower boxes get the compact one. */
export const HCAPTCHA_NORMAL_WIDTH = 303;

const ONLOAD_CALLBACK = "__hcaptchaOnload";
const SCRIPT_URL =
  `https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=${ONLOAD_CALLBACK}`;

export interface HCaptchaRenderParams {
  sitekey: string;
  theme: "light" | "dark";
  size: "normal" | "compact";
  hl: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
}

export interface HCaptchaApi {
  render(container: HTMLElement, params: HCaptchaRenderParams): string;
  reset(widgetId?: string): void;
}

type HCaptchaWindow = Window & { hcaptcha?: HCaptchaApi; [ONLOAD_CALLBACK]?: () => void };

let pending: Promise<HCaptchaApi> | null = null;

/** Injects the hCaptcha script once and resolves with its API. A failed load can be retried. */
export function loadHCaptcha(): Promise<HCaptchaApi> {
  if (pending) return pending;

  pending = new Promise<HCaptchaApi>((resolve, reject) => {
    const win = window as HCaptchaWindow;
    if (win.hcaptcha) {
      resolve(win.hcaptcha);
      return;
    }
    win[ONLOAD_CALLBACK] = () => {
      if (win.hcaptcha) {
        resolve(win.hcaptcha);
        return;
      }
      pending = null;
      reject(new Error("hCaptcha loaded without its API"));
    };

    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onerror = () => {
      script.remove();
      pending = null;
      reject(new Error("hCaptcha failed to load"));
    };
    document.head.appendChild(script);
  });

  return pending;
}
