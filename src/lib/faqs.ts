import { site } from "./site";

export type Faq = {
  question: string;
  answer: string;
};

export const homeFaqs: Faq[] = [
  {
    question: "Wie lange im Voraus sollte ich einen Termin buchen?",
    answer:
      "Für Schnitte empfehlen wir 3–5 Tage Vorlauf, für Farbtermine und Balayage 1–2 Wochen. Samstage sind bei uns besonders beliebt – wer flexibel ist, bekommt dienstags bis donnerstags meist auch kurzfristig einen Termin. Über die Online-Buchung siehst du alle freien Zeiten in Echtzeit.",
  },
  {
    question: "Welche Produkte verwendet ihr?",
    answer:
      "Wir arbeiten mit hochwertigen, salon-exklusiven Pflege- und Farbserien – ammoniakreduziert, tierversuchsfrei und auf dein Haar abgestimmt. In der Beratung erklären wir dir genau, was wir verwenden und warum. Verkaufen werden wir dir nur, was du wirklich brauchst.",
  },
  {
    question: "Gibt es Parkplätze in der Nähe?",
    answer:
      `Ja – das Parkhaus am Kesselbrink ist nur etwa 3 Gehminuten entfernt, alternativ findest du Kurzzeitparkplätze direkt in der ${site.address.street.split(" ")[0]}. Mit der Stadtbahn erreichst du uns über die Haltestelle Jahnplatz in 4 Minuten zu Fuß.`,
  },
  {
    question: "Kann ich Termine online verschieben oder absagen?",
    answer:
      "Klar. In deiner Buchungsbestätigung findest du einen Link, über den du deinen Termin bis 24 Stunden vorher kostenlos verschieben oder stornieren kannst. Kurzfristiger geht es telefonisch oder per WhatsApp – wir finden immer eine Lösung.",
  },
  {
    question: "Wie lange dauert eine Balayage?",
    answer:
      "Plane je nach Haarlänge und Ausgangsfarbe etwa 2,5 bis 4 Stunden ein – inklusive Beratung, Einarbeiten der Farbe, Einwirkzeit, Glossing und Finish. Bei dunkler Ausgangsfarbe sind manchmal zwei Sitzungen nötig; das besprechen wir ehrlich vor dem ersten Termin.",
  },
  {
    question: "Schneidet ihr auch Kinderhaare?",
    answer:
      "Ja, Kinder bis 12 Jahre schneiden wir dienstags bis freitags zum Kindertarif (ab 18 €). Am entspanntesten ist es vormittags, wenn weniger los ist – Kakao gibt's aufs Haus.",
  },
];

export const kontaktFaqs: Faq[] = [
  {
    question: "Wo finde ich euch genau?",
    answer:
      `Du findest uns in der ${site.address.street} in der Bielefelder Altstadt – nur wenige Gehminuten vom Alten Markt und vom Jahnplatz entfernt, gegenüber der kleinen Buchhandlung.`,
  },
  {
    question: "Wie schnell antwortet ihr auf Anfragen?",
    answer:
      "Auf WhatsApp-Nachrichten antworten wir während der Öffnungszeiten meist innerhalb von 30 Minuten. E-Mails und Kontaktformular-Anfragen beantworten wir in der Regel am selben Werktag.",
  },
  {
    question: "Kann ich auch ohne Termin vorbeikommen?",
    answer:
      "Spontane Besuche sind möglich, aber wir können Wartezeiten nicht ausschließen. Sicherer ist die Online-Buchung – dort siehst du freie Termine in Echtzeit, oft sogar noch für denselben Tag.",
  },
  {
    question: "Bietet ihr Geschenkgutscheine an?",
    answer:
      "Ja, Gutscheine gibt es in beliebiger Höhe direkt im Salon – auf Wunsch hübsch verpackt. Ein Anruf genügt und wir legen ihn dir zur Abholung bereit.",
  },
];
