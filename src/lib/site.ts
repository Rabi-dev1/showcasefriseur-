/**
 * Zentrale Stammdaten des Salons.
 * Alle Komponenten und Seiten beziehen Kontaktdaten, Öffnungszeiten
 * und URLs ausschließlich aus dieser Datei.
 */
export const site = {
  name: "HAARWERK",
  claim: "Premium Friseursalon in Bielefeld",
  legalName: "HAARWERK Friseure – Inhaberin Lena Hartmann (Demo)",
  url: "https://haarwerk-bielefeld.example.com",
  phone: "+495214488210",
  phoneDisplay: "0521 448 82 10",
  whatsappNumber: "495214488210",
  email: "hallo@haarwerk-bielefeld.de",
  address: {
    street: "Musterstraße 24",
    zip: "33602",
    city: "Bielefeld",
    region: "Nordrhein-Westfalen",
    country: "DE",
  },
  geo: {
    lat: 52.0211,
    lng: 8.5347,
  },
  openingHours: [
    { days: "Montag", time: "Geschlossen", closed: true },
    { days: "Dienstag – Freitag", time: "09:00 – 19:00 Uhr", closed: false },
    { days: "Samstag", time: "09:00 – 16:00 Uhr", closed: false },
    { days: "Sonntag", time: "Geschlossen", closed: true },
  ],
  /** Schema.org-Format für strukturierte Daten */
  openingHoursSchema: ["Tu-Fr 09:00-19:00", "Sa 09:00-16:00"],
  rating: {
    value: 4.9,
    count: 187,
  },
  instagram: "https://www.instagram.com/",
  priceRange: "€€",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${site.address.street}, ${site.address.zip} ${site.address.city}`
)}&output=embed`;

export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${site.address.street}, ${site.address.zip} ${site.address.city}`
)}`;
