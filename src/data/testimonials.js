export const googleBusinessProfileUrl =
  "https://www.google.com/search?q=iJac+IT+Solutions&stick=H4sIAAAAAAAA_-NgU1IxqEhMMTIzSDY2TzEwSDI3SkmzMqgwszAyM7RINTYzNzG0NDJZxCqY6ZWYrOAZohCcn1NakpmfVwwAds0hmTwAAAA&hl=en&mat=CWkwyxYrUb-hElYBTVDHnpR83i7F5XykXyrKvYbyIuGJiZ3mM6P4BmbAp-21ZWHFgMdfLFvKj7aJlTNYXqBtx4FFcV3rxqA__RgnjPZsM1PHGy54NxYr2vgXCi0eySzeYg&authuser=0";

// reviewedAt is the review's month (YYYY-MM). Google shows only relative ages
// ("hace 16 semanas"), so these were counted back from the ages shown on 2026-12-01.
export const testimonials = [
  {
    id: 1,
    name: "Teresa Mazzinghi",
    comment:
      "Excelente. Muy rápido, un genio y con buen precio. Además de todo lo que sabe!!! Recomiendo 100%",
    rating: 5,
    reviewedAt: "2026-08",
    avatarInitials: "TM",
    image_avatar: "https://res.cloudinary.com/dovghglgj/image/upload/v1786560409/ijac/testimonials/tete_kseomk.jpg",
    source: "Google",
    sourceUrl: googleBusinessProfileUrl,
  },
  {
    id: 2,
    name: "Héctor Rodríguez",
    comment:
      "Desde hace más de una década, cada vez que debí recurrir a iJac IT Solutions, me solucionaron el problema. Doy fe de su profesionalismo, eficiencia y seriedad. Lo recomiendo enfáticamente.",
    rating: 5,
    reviewedAt: "2026-07",
    avatarInitials: "HR",
    image_avatar: "https://res.cloudinary.com/dovghglgj/image/upload/v1786560172/ijac/testimonials/hr_tqfnmj.jpg",
    source: "Google",
    sourceUrl: googleBusinessProfileUrl,
  },
  {
    id: 3,
    name: "Juan Manuel Marchevsky",
    comment:
      "Quiero destacar la excelente experiencia que tuve con IJAC IT. Desde el primer contacto demostraron un alto nivel de profesionalismo, compromiso y conocimiento técnico.\nEntendieron rápidamente nuestras necesidades y ofrecieron soluciones claras, eficientes y bien pensadas.\nEl equipo es muy atento, responde con rapidez y transmite confianza desde el primer momento. Además, se nota que trabajan con responsabilidad y buscan realmente aportar valor, no solo resolver problemas puntuales.\nSin dudas, es una empresa recomendable para quienes buscan servicios IT de calidad.\nMuchas gracias!",
    rating: 5,
    reviewedAt: "2026-03",
    avatarInitials: "JM",
    image_avatar: "https://res.cloudinary.com/ijac-it-solutions/image/upload/v1664910070/portfolio/juanmaAvatar_bfqy5b.jpg",
    source: "Google",
    sourceUrl: googleBusinessProfileUrl,
  },
  {
    id: 4,
    name: "jose luis carmona",
    comment:
      "Quiero destacar el Servicio Técnico brindado desde hace años por el Ingeniero José Carrizo.\nSolucionando...aconsejando y mejorando todo lo referido a Computadoras....Tablets, etc.\nMucha seriedad y resolución concreta..ante los inconvenientes que pueden surgir en el uso de equipos. Una persona y profesional. Muy CONFIABLE.",
    rating: 5,
    reviewedAt: "2026-01",
    avatarInitials: "JC",
    image_avatar: "https://res.cloudinary.com/dovghglgj/image/upload/v1786560266/ijac/testimonials/carmona_ohu99x.jpg",
    source: "Google",
    sourceUrl: googleBusinessProfileUrl,
  },
];
