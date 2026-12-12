import { describe, expect, it } from "vitest";

import { business } from "@/data/business";
import { faqContent, resolveFaqAnswer } from "./faq";

describe("faqContent (es)", () => {
  it("keeps the Spanish questions and answers byte-identical", () => {
    const items = faqContent.es.items.map((item) => ({
      question: item.question,
      answer: resolveFaqAnswer(item.answer),
    }));

    expect(faqContent.es.heading).toBe("Preguntas Frecuentes");
    expect(items).toEqual([
      {
        question: "¿Qué servicios de IT ofrece iJac?",
        answer:
          "iJac IT Solutions ofrece servicios completos de consultoría IT, soporte técnico de pc y mac, asistencias remotas, desarrollo web, webApps, aplicaciones móviles, gestión de infraestructura y soluciones tecnológicas personalizadas para empresas en Argentina y a nivel global.",
      },
      {
        question: "¿Cualquier tipo de empresa puede contactar a iJac?",
        answer:
          "Sí, trabajamos con empresas de todos los tamaños, desde startups hasta grandes corporaciones o, también, emprendedores o particulares adaptando nuestras soluciones tecnológicas a las necesidades específicas de cada cliente.",
      },
      {
        question: "¿Cuál es el horario de atención?",
        answer: `Nuestro horario de atención es ${business.hours.display.toLocaleLowerCase("es")} (GMT-3).`,
      },
      {
        question: "¿Cuál es el tiempo de respuesta para consultas?",
        answer: `El tiempo de respuesta depende del tipo de consulta. Para coordinar la atención, escribinos a ${business.email} o por WhatsApp al ${business.phoneDisplay}.`,
      },
      {
        question: "¿Atienden a domicilio? ¿En qué zonas?",
        answer:
          "Trabajamos principalmente de forma remota o recibiendo los equipos y dispositivos en Almagro. En casos puntuales, podemos ir al domicilio del cliente en CABA y Zona Norte.",
      },
      {
        question: "¿Cómo se arma un presupuesto?",
        answer:
          "El diagnóstico y el presupuesto son gratuitos. Primero diagnosticamos el dispositivo y, luego, te enviamos el presupuesto por WhatsApp o por email.",
      },
      {
        question: "¿Qué medios de pago aceptan?",
        answer: "Aceptamos efectivo, transferencia bancaria y Mercado Pago.",
      },
      {
        question: "¿Dan garantía por los trabajos?",
        answer:
          "Sí, todos nuestros trabajos tienen garantía. El plazo varía según el dispositivo y si se trata de un trabajo de hardware o de software.",
      },
    ]);
  });
});

describe("faqContent (en)", () => {
  it("provides eight English Q&A pairs with no Spanish leakage", () => {
    const items = faqContent.en.items.map((item) => ({
      question: item.question,
      answer: resolveFaqAnswer(item.answer),
    }));

    expect(items).toHaveLength(8);
    for (const item of items) {
      expect(item.question).not.toMatch(/[¿¡]/);
    }
  });

  it("interpolates business data into the hours and response-time answers", () => {
    const items = faqContent.en.items.map((item) => resolveFaqAnswer(item.answer));

    expect(items[2]).toContain("GMT-3");
    expect(items[2]).not.toContain(business.hours.display);
    expect(items[3]).toContain(business.email);
    expect(items[3]).toContain(business.phoneDisplay);
  });
});

describe("resolveFaqAnswer", () => {
  it("returns plain strings unchanged", () => {
    expect(resolveFaqAnswer("plain")).toBe("plain");
  });

  it("invokes function answers", () => {
    expect(resolveFaqAnswer(() => "computed")).toBe("computed");
  });
});
