export type ServiceItem = {
  name: string;
  description: string;
  price: string;
  duration: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  intro: string;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "damen",
    title: "Damen",
    intro:
      "Jeder Schnitt beginnt bei uns mit einer ausführlichen Beratung – inklusive Haarwäsche, Kopfmassage und Finish.",
    items: [
      {
        name: "Damenhaarschnitt",
        description: "Beratung, Wäsche, Schnitt, Föhnen & Finish",
        price: "ab 52 €",
        duration: "ca. 60 Min.",
      },
      {
        name: "Schnitt & Styling Langhaar",
        description: "Für Haare ab Schulterlänge, inkl. Pflege-Treatment",
        price: "ab 64 €",
        duration: "ca. 75 Min.",
      },
      {
        name: "Pony-Service",
        description: "Nachschnitt zwischen den Terminen – für Stammkund:innen",
        price: "12 €",
        duration: "ca. 15 Min.",
      },
      {
        name: "Föhnen & Styling",
        description: "Wäsche, Föhnen, Glätten oder Wellen",
        price: "ab 32 €",
        duration: "ca. 40 Min.",
      },
    ],
  },
  {
    id: "herren",
    title: "Herren",
    intro:
      "Klassisch, modern oder mit Bartpflege – präzise Schnitte ohne Wartezimmer-Gefühl, gern mit Online-Termin.",
    items: [
      {
        name: "Herrenhaarschnitt",
        description: "Beratung, Wäsche, Schnitt, Styling",
        price: "ab 36 €",
        duration: "ca. 45 Min.",
      },
      {
        name: "Maschinenschnitt",
        description: "Eine Schnittlänge, inkl. Konturen",
        price: "24 €",
        duration: "ca. 25 Min.",
      },
      {
        name: "Schnitt & Bart",
        description: "Haarschnitt plus Bartkonturen mit Messer-Finish",
        price: "ab 49 €",
        duration: "ca. 60 Min.",
      },
      {
        name: "Bartpflege",
        description: "Trimmen, Konturen, pflegendes Bartöl",
        price: "ab 19 €",
        duration: "ca. 20 Min.",
      },
    ],
  },
  {
    id: "farbe",
    title: "Farbe & Balayage",
    intro:
      "Unsere Färbetechniken werden individuell auf Hautton, Ausgangsfarbe und Alltag abgestimmt. Alle Preise inkl. Pflege und Föhnen – den genauen Preis besprechen wir transparent vor der Behandlung.",
    items: [
      {
        name: "Balayage",
        description: "Freihand-Technik für natürliche Verläufe, inkl. Glossing",
        price: "ab 160 €",
        duration: "ca. 3 Std.",
      },
      {
        name: "Strähnen / Foliensträhnen",
        description: "Klassische Highlights, fein oder kontrastreich",
        price: "ab 95 €",
        duration: "ca. 2 Std.",
      },
      {
        name: "Coloration / Ansatzfarbe",
        description: "Vollfarbe oder Ansatz, ammoniakreduziert",
        price: "ab 68 €",
        duration: "ca. 90 Min.",
      },
      {
        name: "Glossing / Tönung",
        description: "Farbauffrischung mit Glanz-Effekt",
        price: "ab 45 €",
        duration: "ca. 45 Min.",
      },
      {
        name: "Farbkorrektur",
        description: "Individuelle Planung nach kostenloser Erstberatung",
        price: "auf Anfrage",
        duration: "individuell",
      },
    ],
  },
  {
    id: "styling",
    title: "Styling & Anlässe",
    intro:
      "Ob Hochzeit, Abiball oder einfach ein besonderer Abend – wir stylen euch entspannt und zuverlässig, auf Wunsch mit Probetermin.",
    items: [
      {
        name: "Hochsteckfrisur",
        description: "Inkl. Vorbesprechung, Haltbarkeits-Finish",
        price: "ab 75 €",
        duration: "ca. 75 Min.",
      },
      {
        name: "Brautstyling",
        description: "Mit Probetermin, am Hochzeitstag auch früh morgens",
        price: "ab 180 €",
        duration: "nach Absprache",
      },
      {
        name: "Glätten / Wellen / Locken",
        description: "Event-Styling mit Hitzeschutz",
        price: "ab 38 €",
        duration: "ca. 45 Min.",
      },
      {
        name: "Olaplex / Pflege-Treatment",
        description: "Intensive Strukturpflege, einzeln oder als Zusatz",
        price: "ab 25 €",
        duration: "ca. 20 Min.",
      },
    ],
  },
];

/** Kompakte Auswahl für die Startseite */
export const featuredServices = [
  { name: "Damenhaarschnitt", price: "ab 52 €", href: "/services#damen" },
  { name: "Herrenhaarschnitt", price: "ab 36 €", href: "/herrenhaarschnitt-bielefeld" },
  { name: "Balayage", price: "ab 160 €", href: "/balayage-bielefeld" },
  { name: "Strähnen", price: "ab 95 €", href: "/services#farbe" },
  { name: "Coloration", price: "ab 68 €", href: "/haarfaerbung-bielefeld" },
  { name: "Styling", price: "ab 32 €", href: "/services#styling" },
  { name: "Hochsteckfrisuren", price: "ab 75 €", href: "/services#styling" },
  { name: "Bartpflege", price: "ab 19 €", href: "/services#herren" },
];
