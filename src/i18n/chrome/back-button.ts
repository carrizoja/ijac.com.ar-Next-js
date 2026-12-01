import type { Locale } from "../routing";

interface BackButtonContent {
  homeLabel: string;
  homeTitle: string;
  backLabel: string;
}

export const backButtonContent: Record<Locale, BackButtonContent> = {
  es: { homeLabel: "Ir al Inicio", homeTitle: "Ir al inicio", backLabel: "Volver Atrás" },
  en: { homeLabel: "Go to home", homeTitle: "Go to the home page", backLabel: "Go back" },
};
