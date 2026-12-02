export const business = {
  name: "iJac IT Solutions",
  email: "jose.carrizo@ijac.com.ar",
  /**
   * Web3Forms access key for the contact form. Public by design: it only routes
   * submissions to the owner's inbox. While empty, the form is not rendered.
   */
  web3formsAccessKey: "d296c93e-edca-431d-923d-b6ed600527fb",
  /**
   * Google Calendar appointment schedule for remote support (a
   * calendar.app.google link). While empty, the booking link is not rendered.
   */
  remoteSupportBookingUrl: "https://calendar.app.google/k7YMN2GZ4EWV2WsdA",
  /** Facts the About section shows, supplied by the owner. */
  foundedYear: 2013,
  computersRepaired: 300,
  /** From the Google Business profile on 2026-12-02. Update when the count changes. */
  googleRating: { value: 5, reviewCount: 141 },
  phoneDisplay: "+54 11 3086-2409",
  phoneHref: "+541130862409",
  whatsappUrl:
    "https://wa.me/541130862409?text=Hola%20iJAC%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20servicios",
  location: "Almagro, Buenos Aires, Argentina",
  streetAddress: "Colombres 195, Almagro",
  addressLocality: "Buenos Aires",
  addressRegion: "CABA",
  postalCode: "C1177",
  addressCountry: "AR",
  geo: {
    latitude: "-34.6119",
    longitude: "-58.4206",
  },
  areasServed: [
    "Almagro",
    "Caballito",
    "Boedo",
    "Balvanera",
    "Villa Crespo",
    "Palermo",
    "Recoleta",
    "CABA",
    "Buenos Aires",
  ],
  hours: {
    display: "Lunes a viernes de 9:00 a 18:00",
    schema: "Mo-Fr 09:00-18:00",
  },
} as const;

/** schema.org PostalAddress shared by every JSON-LD block that names the business. */
export const businessPostalAddress = {
  "@type": "PostalAddress",
  streetAddress: business.streetAddress,
  addressLocality: business.addressLocality,
  addressRegion: business.addressRegion,
  postalCode: business.postalCode,
  addressCountry: business.addressCountry,
} as const;
