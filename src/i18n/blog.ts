import type { BlogPostType } from "@/lib/blog";
import type { Locale } from "./routing";

export interface BlogContent {
  navLabel: string;
  heading: string;
  intro: string;
  typeLabel: Record<BlogPostType, string>;
  updatedLabel: string;
  serviceCtaHeading: string;
  serviceCtaLink: string;
  whatsappCta: string;
  relatedHeading: string;
  breadcrumbHome: string;
  metaTitle: string;
  metaDescription: string;
}

export const blogContent: Record<Locale, BlogContent> = {
  es: {
    navLabel: "Blog",
    heading: "Blog",
    intro: "Casos reales y soluciones a problemas comunes, en Almagro y CABA.",
    typeLabel: { "case-study": "Caso real", guide: "Guía" },
    updatedLabel: "Actualizado",
    serviceCtaHeading: "¿Te pasa algo parecido?",
    serviceCtaLink: "Ver el servicio",
    whatsappCta: "Escribinos por WhatsApp",
    relatedHeading: "Artículos relacionados",
    breadcrumbHome: "Inicio",
    metaTitle: "Blog: casos reales y soluciones IT en Almagro y CABA",
    metaDescription:
      "Trabajos reales de iJac IT Solutions y soluciones a los problemas informáticos más comunes, en Almagro, Caballito y CABA.",
  },
  en: {
    navLabel: "Blog",
    heading: "Blog",
    intro: "Real client jobs and fixes for common problems, in Almagro and Buenos Aires.",
    typeLabel: { "case-study": "Client job", guide: "Guide" },
    updatedLabel: "Updated",
    serviceCtaHeading: "Dealing with something similar?",
    serviceCtaLink: "See the service",
    whatsappCta: "Message us on WhatsApp",
    relatedHeading: "Related articles",
    breadcrumbHome: "Home",
    metaTitle: "Blog: real IT jobs and fixes in Buenos Aires",
    metaDescription:
      "Real jobs by iJac IT Solutions and fixes for the most common computer problems, in Almagro, Caballito and Buenos Aires.",
  },
};
