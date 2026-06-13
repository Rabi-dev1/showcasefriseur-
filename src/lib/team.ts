export type TeamMember = {
  id: string;
  name: string;
  role: string;
  speciality: string;
  bio: string;
  image: string;
  /** Für die Terminbuchung */
  bookableFor: string[];
};

export const team: TeamMember[] = [
  {
    id: "lena",
    name: "Lena Hartmann",
    role: "Inhaberin & Master-Stylistin",
    speciality: "Balayage & Blond-Spezialistin",
    bio: "Lena hat HAARWERK 2017 gegründet – nach Stationen in Hamburg und Düsseldorf wollte sie zurück in ihre Heimatstadt Bielefeld. Wenn sie nicht gerade Farbverläufe zaubert, findet man sie samstags auf dem Wochenmarkt am Siegfriedplatz.",
    image: "/images/team/lena.svg",
    bookableFor: ["Balayage", "Strähnen", "Coloration", "Damenhaarschnitt"],
  },
  {
    id: "miriam",
    name: "Miriam Öztürk",
    role: "Color-Direktorin",
    speciality: "Farbkorrekturen & kreative Colorationen",
    bio: "Miriam ist unsere Farb-Flüsterin: Sie rettet missglückte Selbstversuche und mixt Nuancen, die exakt zu Hautton und Alltag passen. Ihre Kund:innen kommen teilweise extra aus Gütersloh und Herford zu ihr.",
    image: "/images/team/miriam.svg",
    bookableFor: ["Coloration", "Farbkorrektur", "Glossing", "Balayage"],
  },
  {
    id: "jonas",
    name: "Jonas Brinkmann",
    role: "Stylist & Barber",
    speciality: "Herrenschnitte & Bartpflege",
    bio: "Jonas verbindet klassisches Barbering mit modernen Schnitten – präzise Konturen, ehrliche Beratung, kein Schnickschnack. In seiner Freizeit spielt er Fußball beim VfB Fichte und kennt gefühlt halb Bielefeld.",
    image: "/images/team/jonas.svg",
    bookableFor: ["Herrenhaarschnitt", "Schnitt & Bart", "Bartpflege", "Maschinenschnitt"],
  },
  {
    id: "sophie",
    name: "Sophie Krüger",
    role: "Stylistin",
    speciality: "Hochsteckfrisuren & Brautstyling",
    bio: "Sophie liebt besondere Anlässe: Über 60 Bräute hat sie in den letzten drei Jahren gestylt – entspannt, pünktlich und mit einem Händchen für Frisuren, die den ganzen Tag halten. Ihr Geheimtipp: der Probetermin.",
    image: "/images/team/sophie.svg",
    bookableFor: ["Hochsteckfrisur", "Brautstyling", "Damenhaarschnitt", "Styling"],
  },
];
