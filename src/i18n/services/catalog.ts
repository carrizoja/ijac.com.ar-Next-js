import { getServiceBySlug, getServiceSlugs } from "../../data/services.js";
import type { Locale } from "../routing";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceCopy {
  /** Locale-specific slug: the canonical Spanish slug for "es", the English slug for "en". */
  slug: string;
  /** Canonical Spanish slug — the stable identity shared across locales. */
  slugEs: string;
  title: string;
  seoTitle?: string;
  desc: string;
  seoIntro: string;
  fullDescription: string;
  highlights: string[];
  keywords?: string[];
  faqs?: ServiceFaqItem[];
  ctaLabel: string;
  alt: string;
  src: string;
}

interface EnglishServiceCopy {
  slugEn: string;
  title: string;
  seoTitle?: string;
  desc: string;
  seoIntro: string;
  fullDescription: string;
  highlights: string[];
  keywords?: string[];
  faqs?: ServiceFaqItem[];
  ctaLabel: string;
  alt: string;
}

/**
 * English copy for the canonical Spanish catalog in `src/data/services.js`.
 * Keyed by the canonical (Spanish) slug — the only stable identity a service
 * has across locales. `src` (the image URL) is intentionally not duplicated
 * here; it is always read from the Spanish catalog via `getServiceBySlug`.
 *
 * The title/desc/alt for the four services already surfaced on the homepage
 * featured cards (`src/i18n/home/services.ts`) reuse those exact reviewed
 * strings so a service never reads differently on the home page vs. its
 * detail page.
 */
const englishCatalog: Record<string, EnglishServiceCopy> = {
  "ciberseguridad-proteccion-datos": {
    slugEn: "cybersecurity-data-protection",
    title: "Cybersecurity and Data Protection for Businesses",
    seoTitle: "Cybersecurity for Businesses in Almagro, CABA",
    desc: "Firewall control, local network monitoring, user administration, malware protection, and security cameras.",
    seoIntro:
      "We strengthen the operational security of small and midsize businesses and work teams with concrete measures to prevent unauthorized access, data loss, and service outages.",
    fullDescription:
      "We design and implement cybersecurity schemes for businesses that need to protect their equipment, local network, and critical business information. We combine firewall configuration, preventive monitoring, user administration, and device hardening to reduce risk without complicating day-to-day operations.",
    highlights: [
      "Configuration and administration of firewalls, antivirus, and anti-malware.",
      "Monitoring of the local network, access, and connected devices.",
      "User and permission management, plus preventive measures to safeguard data.",
    ],
    faqs: [
      {
        question: "What does the cybersecurity service for small businesses in CABA include?",
        answer:
          "It includes a local network audit, firewall and router configuration, antivirus and anti-malware protection on workstations, user access management, and backup policies.",
      },
      {
        question: "Do you offer on-site support in Almagro and across Buenos Aires City?",
        answer:
          "We mostly work through remote support or by receiving equipment at our Almagro location (Colombres 195). In specific cases, we can visit clients in Buenos Aires City (CABA) and the northern suburbs (Zona Norte).",
      },
      {
        question: "Do you install security cameras?",
        answer:
          "Yes. Security camera installation is part of our cybersecurity service, along with firewall control on computers and routers, local network monitoring, and antivirus and anti-malware installation.",
      },
      {
        question: "Which antivirus do you recommend for a small business?",
        answer:
          "It depends on each client's infrastructure. We usually use Windows Defender, and we also recommend ESET NOD32 subscriptions.",
      },
    ],
    ctaLabel: "Request a security assessment",
    alt: "Cybersecurity and data protection for businesses in Buenos Aires",
  },
  "armado-pcs-hardware": {
    slugEn: "pc-building-hardware-consulting",
    title: "Custom Gaming PC Building and Hardware Consulting in Almagro, Buenos Aires",
    seoTitle: "Custom Gaming PC Building in Almagro, CABA",
    desc: "Custom gaming PC assembly and configuration, operating system installation, FPS and thermal optimization, and guidance on component purchases",
    seoIntro:
      "We build custom gaming PCs, workstations, and office computers in Almagro, CABA, with compatible components (AMD Ryzen, Intel Core, NVIDIA GeForce RTX, Radeon) and configurations built for real-world performance.",
    fullDescription:
      "At our lab in Almagro (Buenos Aires), we advise on and build custom gaming PCs and professional workstations based on budget, intended use, and expected lifespan. We also optimize existing equipment, perform cable management and BIOS updates, install operating systems, and help choose reliable components to avoid bottlenecks or unnecessary purchases.",
    highlights: [
      "Component selection based on gaming or workstation performance goals and budget.",
      "Professional assembly, cable management, BIOS tuning, and operating system installation in Almagro, CABA.",
      "Thermal optimization and recommendations for future GPU, RAM, and SSD upgrades.",
    ],
    keywords: [
      "custom gaming PC building Buenos Aires",
      "PC builder Almagro CABA",
      "hardware consulting Buenos Aires",
      "workstation PC assembly Argentina",
    ],
    faqs: [
      {
        question: "Where do you build custom gaming PCs in Buenos Aires?",
        answer:
          "Our workshop is located at Colombres 195 in Almagro (CABA), close to Caballito, Boedo, Villa Crespo, and Palermo. You can bring your own components or ask us for full component selection and sourcing guidance.",
      },
      {
        question: "Can I bring my own parts for you to assemble my gaming PC?",
        answer:
          "Yes. If you already purchased your components, we handle the complete assembly, clean cable management, thermal paste application, BIOS update, XMP/EXPO memory profile configuration, OS installation, and stress testing.",
      },
      {
        question: "How is a professionally built gaming PC different from a prebuilt one?",
        answer:
          "With a custom build we avoid generic power supplies and unbalanced components that create bottlenecks. We choose each part for the games or programs you use (1080p, 1440p, 4K, streaming, or rendering) and make sure of good airflow and room for future upgrades.",
      },
      {
        question: "Can you advise me on upgrading the PC I already have?",
        answer:
          "Yes. We advise you on buying graphics cards and AMD Ryzen and Intel Core processors, based on the games or programs you use.",
      },
    ],
    ctaLabel: "Request hardware guidance",
    alt: "Custom gaming PC building and hardware consulting in Almagro, Buenos Aires",
  },
  "redes-wifi-cableado": {
    slugEn: "wifi-networks-structured-cabling",
    title: "Wi-Fi Networks and Structured Cabling",
    desc: "Wired and wireless networks, router configuration, monitoring, optimization, and connectivity support.",
    seoIntro:
      "We design stable networks for offices, storefronts, and homes that need reliable coverage, speed, and a well-organized infrastructure.",
    fullDescription:
      "We implement Wi-Fi and wired networks focused on stability, coverage, and ease of maintenance. We assess the space, position routers and access points, resolve connectivity issues, and leave a solid foundation to grow without improvisation.",
    highlights: [
      "Structured cabling and wireless network installation.",
      "Configuration of routers, access points, and basic network segmentation.",
      "Coverage optimization and connectivity troubleshooting.",
    ],
    faqs: [
      {
        question: "Do you install Wi-Fi networks and network cabling in offices and homes in Almagro and CABA?",
        answer:
          "Yes. We survey the property in Almagro and anywhere in Buenos Aires City to eliminate Wi-Fi dead zones, install access points (Access Points / Mesh), and organize the structured cabling.",
      },
      {
        question: "Do you fix network connectivity problems?",
        answer:
          "Yes. We diagnose and fix connectivity problems, monitor and optimize the network, wired or Wi-Fi, and configure routers and access points.",
      },
      {
        question: "How do you improve Wi-Fi signal in areas with no coverage?",
        answer:
          "We measure the signal first. Then we install a mesh system or access points and extend the network cabling as far as needed to cover every space.",
      },
      {
        question: "Do you set up routers and access points from any brand?",
        answer:
          "Yes, we set up routers and access points from any brand.",
      },
    ],
    ctaLabel: "Ask about network installation",
    alt: "Wi-Fi network and structured cabling installation in Buenos Aires",
  },
  "soporte-tecnico-pc-mac-apple": {
    slugEn: "technical-support-pc-mac-apple",
    title: "Technical Support for PC, Mac, and Apple",
    desc: "Hardware and software diagnostics, preventive maintenance, configuration, and technical guidance.",
    seoIntro:
      "We provide technical support for Windows and Apple devices, focused on fast diagnostics, maintenance, and operational continuity.",
    fullDescription:
      "We handle hardware and software issues on PCs, laptops, Mac computers, and Apple devices. We perform preventive and corrective maintenance, initial setup, error resolution, and ongoing technical support for individuals, professionals, and small businesses.",
    highlights: [
      "Fault diagnostics on PC, MacBook, iMac, iPhone, and iPad.",
      "Preventive maintenance, cleaning, configuration, and updates.",
      "Resolution of software, performance, and connectivity issues.",
    ],
    faqs: [
      {
        question: "Where is the PC and Mac repair service in Almagro?",
        answer:
          "We are at Colombres 195, Almagro (CABA), Monday to Friday from 9:00 to 18:00. We also offer immediate remote assistance through TeamViewer.",
      },
      {
        question: "Do you clean and maintain gaming PCs and laptops?",
        answer:
          "Yes. We do deep internal cleaning, replace the thermal paste with a high-quality one, optimize airflow, and upgrade SSD storage and RAM.",
      },
      {
        question: "Do you offer remote technical support?",
        answer:
          "Yes. We use professional TeamViewer licenses to provide remote technical support to individuals and businesses, wherever they are.",
      },
      {
        question: "Do you also set up iPhones and iPads?",
        answer:
          "Yes. Besides PCs, we set up MacBook Pro, Mac mini, iMac, iPhone and iPad.",
      },
    ],
    ctaLabel: "Request technical support",
    alt: "Technical support for Apple, Mac, and PC devices in Buenos Aires",
  },
  "diseno-ux-ui": {
    slugEn: "ux-ui-design",
    title: "UX/UI Design",
    desc: "User research, wireframe and prototype creation, interface design, and usability testing",
    seoIntro:
      "We design clear, functional, and consistent digital experiences so every product is easy to understand and use.",
    fullDescription:
      "We turn business goals and user needs into intuitive interfaces. We work with research, information architecture, wireframes, prototypes, and validation to reduce friction and improve the experience across sites, systems, and applications.",
    highlights: [
      "User research and definition of key flows.",
      "Wireframes, prototypes, and coherent visual systems.",
      "Usability testing to iterate with sound judgment.",
    ],
    faqs: [
      {
        question: "What is UX/UI design?",
        answer:
          "UX (user experience) design makes sure a website or app is clear and easy to use. UI (user interface) design covers how it looks: screens, buttons, typefaces and colors.",
      },
      {
        question: "What does the UX/UI design service include?",
        answer:
          "It includes user research, wireframes and prototypes, interface design, and usability testing.",
      },
      {
        question: "Can you redesign the experience of a site or app I already have?",
        answer:
          "Yes. We analyze the current site first, and then we can redesign and implement it.",
      },
      {
        question: "What do you deliver at the end of the project?",
        answer:
          "We create wireframes, prototypes, Figma files, and a style guide. In most cases we deliver them as PDFs; prototypes are shared through an access link.",
      },
    ],
    ctaLabel: "Talk about UX/UI design",
    alt: "UX/UI design in Buenos Aires",
  },
  "desarrollo-web-apps": {
    slugEn: "web-app-development",
    title: "Web and Mobile Application Development",
    desc: "Responsive websites, interactive web applications, search optimization, and ongoing maintenance.",
    seoIntro:
      "Professional web design and development: sites, online stores, and applications designed for performance, scalability, and search visibility from day one.",
    fullDescription:
      "We do custom web design and develop websites, web apps, and mobile products focused on user experience, speed, organic ranking, and maintainability. We can work on anything from a landing page to a custom solution for internal processes, sales, or customer service.",
    highlights: [
      "Responsive development of websites, apps, and internal tools.",
      "Technical SEO optimization and performance improvements.",
      "Ongoing maintenance, adjustments, and new features.",
    ],
    faqs: [
      {
        question: "Do you build websites optimized to rank on Google (SEO)?",
        answer:
          "Yes. All our builds include an SEO-ready technical architecture, very fast loading, a mobile-friendly design, structured data, and optimization for local searches in CABA and Argentina.",
      },
      {
        question: "Do I need to hire a web designer and a developer separately?",
        answer:
          "No. We handle web design and development in the same project: we define the site's structure and visual design, build it to measure, mobile-friendly and optimized for search engines, and then maintain it.",
      },
      {
        question: "Does building the site include the domain and hosting?",
        answer:
          "It's up to you. If you want us to handle the domain and hosting, we include them in the quote. If you'd rather handle them yourself, you share the corresponding access credentials with us.",
      },
      {
        question: "Can I update my site's content myself?",
        answer:
          "Yes. We can build a custom admin panel or connect a content management system such as Sanity, and we train you to use it. If you'd rather we make the changes, we do that too.",
      },
      {
        question: "Do you maintain sites you didn't build?",
        answer:
          "Yes, we maintain sites created by other developers.",
      },
    ],
    ctaLabel: "Request a digital proposal",
    alt: "Web and mobile application development in Buenos Aires",
  },
  "data-science-inteligencia-artificial": {
    slugEn: "data-science-artificial-intelligence",
    title: "Data Science and Artificial Intelligence (AI)",
    desc: "Data analysis, data visualization, predictive modeling, and implementation of artificial intelligence solutions",
    seoIntro:
      "We turn data into decisions with dashboards, models, and automations aimed at real business problems.",
    fullDescription:
      "We apply data analysis, visualization, predictive modeling, and artificial intelligence to uncover patterns, automate tasks, and improve decisions. The approach is practical: we prioritize measurable, understandable solutions so results can be incorporated into daily work.",
    highlights: [
      "Exploratory analysis and visualization of critical information.",
      "Predictive models and AI-driven process automation.",
      "Implementations driven by metrics and concrete use cases.",
    ],
    faqs: [
      {
        question: "What does the data science and artificial intelligence service include?",
        answer:
          "It includes data analysis and visualization, predictive modeling, and implementing artificial intelligence solutions.",
      },
      {
        question: "What is predictive modeling?",
        answer:
          "It's using historical data to estimate what may happen next, for example how much of a product will sell.",
      },
      {
        question: "What data do I need to start an analysis?",
        answer:
          "We can work with spreadsheets, sales records, a database, or a minimum amount of history. If the data is messy, we help you clean it up so it can be standardized.",
      },
      {
        question: "Can you add AI tools to the systems I already use?",
        answer:
          "Yes. We integrate chatbots on websites or WhatsApp, and automations connected to your CRM (customer management system) or your spreadsheets.",
      },
    ],
    ctaLabel: "Explore AI solutions",
    alt: "Data Science and Artificial Intelligence in Buenos Aires",
  },
  "branding-marketing-digital": {
    slugEn: "branding-digital-marketing",
    title: "Branding and Digital Marketing Strategy",
    desc: "Brand identity development, logo design, style guide creation, and brand positioning strategies",
    seoIntro:
      "We define clearer, more memorable brands that are ready to sustain a consistent digital presence.",
    fullDescription:
      "We help build a consistent visual and verbal identity for businesses and professionals who need to communicate their value proposition more effectively. From the logo and style guide to positioning strategy, we make sure every touchpoint reinforces brand perception.",
    highlights: [
      "Visual identity, logo, and brand asset design.",
      "Definition of graphic guidelines and communication tone.",
      "Digital positioning strategies aligned with the business.",
    ],
    faqs: [
      {
        question: "What does brand identity development include?",
        answer:
          "It includes logo design, a style guide, and a brand positioning strategy.",
      },
      {
        question: "What is a style guide and what is it for?",
        answer:
          "It's a document that collects the rules for using the brand: logo, colors and typefaces. It keeps the brand looking the same on the website, social media and print.",
      },
      {
        question: "Can you refresh the logo of an existing brand?",
        answer:
          "Yes, we can update the logo or redesign it completely.",
      },
    ],
    ctaLabel: "Boost my brand",
    alt: "Branding and digital marketing strategy in Buenos Aires",
  },
};

/** Resolves the English slug for a canonical Spanish slug, when translated. */
export function getEnglishSlug(slugEs: string): string | undefined {
  return englishCatalog[slugEs]?.slugEn;
}

/** Resolves the canonical Spanish slug for an English slug. */
export function getCanonicalSlug(slugEn: string): string | undefined {
  return Object.entries(englishCatalog).find(([, entry]) => entry.slugEn === slugEn)?.[0];
}

/** Lists the slugs a locale's service routes use, in catalog order. */
export function getServiceSlugsForLocale(locale: Locale): string[] {
  if (locale === "es") return getServiceSlugs();

  return getServiceSlugs()
    .map((slugEs) => getEnglishSlug(slugEs))
    .filter((slugEn): slugEn is string => Boolean(slugEn));
}

/** Resolves the full copy for a service (by its canonical slug) in a locale. */
export function getServiceCopyForLocale(
  slugEs: string,
  locale: Locale,
): ServiceCopy | undefined {
  const source = getServiceBySlug(slugEs);
  if (!source) return undefined;

  if (locale === "es") {
    return {
      slug: source.slug,
      slugEs: source.slug,
      title: source.title,
      seoTitle: source.seoTitle,
      desc: source.desc,
      seoIntro: source.seoIntro,
      fullDescription: source.fullDescription,
      highlights: source.highlights,
      keywords: source.keywords,
      faqs: source.faqs,
      ctaLabel: source.ctaLabel,
      alt: source.alt,
      src: source.src,
    };
  }

  const english = englishCatalog[slugEs];
  if (!english) return undefined;

  return {
    slug: english.slugEn,
    slugEs: source.slug,
    title: english.title,
    seoTitle: english.seoTitle,
    desc: english.desc,
    seoIntro: english.seoIntro,
    fullDescription: english.fullDescription,
    highlights: english.highlights,
    keywords: english.keywords,
    faqs: english.faqs,
    ctaLabel: english.ctaLabel,
    alt: english.alt,
    src: source.src,
  };
}

/** Resolves a service from a locale-specific slug (English slug for "en", canonical for "es"). */
export function getServiceByLocaleSlug(slug: string, locale: Locale): ServiceCopy | undefined {
  if (locale === "es") return getServiceCopyForLocale(slug, "es");

  const slugEs = getCanonicalSlug(slug);
  if (!slugEs) return undefined;

  return getServiceCopyForLocale(slugEs, "en");
}

/**
 * Splits a service's one-line scope copy into list items. Spanish copy separates items
 * with " - "; English copy is a comma-separated sentence ending in "and …".
 */
export function getServiceScopeItems(desc: string, locale: Locale): string[] {
  const separator = locale === "es" ? /\s+-\s+/ : /,\s*(?:and\s+)?/;

  return desc
    .split(separator)
    .map((item) => item.trim().replace(/\.$/, ""))
    .filter(Boolean)
    .map((item) => item.charAt(0).toLocaleUpperCase(locale) + item.slice(1));
}
