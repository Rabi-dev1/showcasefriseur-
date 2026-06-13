import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import { BookButton, WhatsAppButton } from "@/components/cta";
import type { Faq } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Balayage Bielefeld – natürliche Farbverläufe vom Profi | HAARWERK",
  description:
    "Balayage in Bielefeld vom spezialisierten Salon: Freihand-Technik, schonende Aufhellung, inkl. Glossing & Pflege. Ab 160 € – jetzt online Termin buchen oder Foto-Beratung per WhatsApp.",
  path: "/balayage-bielefeld",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Balayage Bielefeld", path: "/balayage-bielefeld" },
];

const faqs: Faq[] = [
  {
    question: "Wie lange dauert eine Balayage?",
    answer:
      "Plane je nach Haarlänge und Ausgangsfarbe 2,5 bis 4 Stunden ein. Dazu gehören Beratung, das Freihand-Auftragen der Aufhellung, Einwirkzeit, Glossing und das Finish. Bei sehr dunkler oder vorbehandelter Ausgangsfarbe verteilen wir die Aufhellung manchmal auf zwei Termine – das schont dein Haar.",
  },
  {
    question: "Was kostet eine Balayage in Bielefeld bei euch?",
    answer:
      "Unsere Balayage beginnt bei 160 € inklusive Glossing, Pflege und Föhnen. Der Endpreis hängt von Haarlänge, Haardichte und Aufwand ab – wir nennen ihn dir verbindlich vor der Behandlung. Schick uns gern vorab ein Foto per WhatsApp für eine erste Einschätzung.",
  },
  {
    question: "Wie oft muss eine Balayage aufgefrischt werden?",
    answer:
      "Das ist der große Vorteil: Weil die Farbe weich verläuft, gibt es keinen harten Ansatz. Die meisten Kundinnen kommen alle 3 bis 5 Monate zur Auffrischung. Zwischendurch hält ein Glossing (ab 45 €) den Ton frisch und das Haar glänzend.",
  },
  {
    question: "Funktioniert Balayage auch bei dunklen oder gefärbten Haaren?",
    answer:
      "Ja – aber ehrliche Antwort: nicht immer in einer Sitzung. Dunkle Naturhaare lassen sich meist gut aufhellen, bei dunkel gefärbten Längen arbeiten wir schrittweise, um die Haarstruktur zu schützen. In der kostenlosen Erstberatung sagen wir dir genau, was realistisch ist.",
  },
  {
    question: "Was ist der Unterschied zwischen Balayage und Strähnen?",
    answer:
      "Klassische Foliensträhnen setzen gleichmäßige, definierte Akzente ab dem Ansatz. Bei der Balayage malen wir die Aufhellung frei mit dem Pinsel ins Haar – das Ergebnis wirkt wie von der Sonne geküsst und wächst ohne harte Kante heraus. Welche Technik besser passt, hängt von Typ und Pflegeaufwand ab.",
  },
];

export default function BalayageBielefeldPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />

        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-olive-900 sm:text-5xl">
          Balayage in Bielefeld: natürliche Farbverläufe, die mit dir mitwachsen
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-warmgray-700">
          Sonnengeküsste Längen ohne harten Ansatz – das ist das Versprechen der
          Balayage. Bei HAARWERK in der Bielefelder Altstadt ist die
          Freihand-Technik Chefinnensache: Inhaberin Lena Hartmann hat sich auf
          Balayage und Blond-Töne spezialisiert und bringt Erfahrung aus
          Salons in Hamburg und Düsseldorf mit nach Ostwestfalen.
        </p>

        <div className="mt-7 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
          <BookButton label="Balayage-Termin buchen" />
          <WhatsAppButton
            label="Foto-Beratung per WhatsApp"
            message="Hallo! Ich interessiere mich für eine Balayage und schicke euch gleich ein Foto meiner aktuellen Haarfarbe."
          />
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Was Balayage besonders macht
          </h2>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            „Balayage“ kommt aus dem Französischen und bedeutet „fegen“ – und
            genau so arbeiten wir: Die Aufhellung wird mit dem Pinsel frei
            Hand in die Längen und Spitzen „gefegt“, Strähne für Strähne, dort
            wo die Sonne dein Haar natürlich aufhellen würde. Anders als bei
            klassischen Foliensträhnen entsteht kein gleichmäßiges Muster,
            sondern ein weicher, individueller Verlauf.
          </p>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Der praktische Vorteil: Eine gut gemachte Balayage wächst ohne
            sichtbare Kante heraus. Statt alle sechs Wochen zum Ansatzfärben zu
            müssen, reicht den meisten unserer Kundinnen eine Auffrischung alle
            drei bis fünf Monate. Gerade wer aus dem Bielefelder Umland anreist,
            weiß diesen geringen Pflegeaufwand zu schätzen.
          </p>

          <h3 className="mt-8 font-display text-2xl font-semibold text-olive-900">
            So läuft dein Balayage-Termin bei uns ab
          </h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-warmgray-700">
            <li>
              <strong className="text-ink">Beratung (ca. 20 Minuten):</strong>{" "}
              Wir analysieren Ausgangsfarbe, Haarzustand und frühere
              Behandlungen. Bring gern Inspirationsbilder mit – wir sagen dir
              ehrlich, was mit deinem Haar machbar ist und was (noch) nicht.
            </li>
            <li>
              <strong className="text-ink">Freihand-Aufhellung:</strong> Lena
              oder Miriam setzen die Aufhellung individuell – passend zu
              Schnitt, Gesichtsform und Scheitel. Hier entscheidet sich, ob
              eine Balayage natürlich oder „gestreift“ aussieht.
            </li>
            <li>
              <strong className="text-ink">Glossing:</strong> Nach dem
              Aufhellen verleihen wir dem Ergebnis mit einem Glossing den
              finalen Ton – von kühlem Beige-Blond bis warmem Karamell – und
              versiegeln die Haarstruktur.
            </li>
            <li>
              <strong className="text-ink">Pflege & Finish:</strong>{" "}
              Aufbau-Pflege, Schnitt der Spitzen auf Wunsch, Styling. Du gehst
              mit einem Ergebnis nach Hause, das du auch selbst reproduzieren
              kannst.
            </li>
          </ol>

          <h3 className="mt-8 font-display text-2xl font-semibold text-olive-900">
            Schonend aufhellen statt „platinblond um jeden Preis“
          </h3>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Wir arbeiten mit ammoniakreduzierten Produkten und
            strukturschützenden Zusätzen (z. B. Bond-Buildern), die die
            Haarbrücken während der Aufhellung schützen. Und wir sagen auch mal
            Nein: Wenn dein Haar nach mehreren Colorationen erst Aufbau-Pflege
            braucht, empfehlen wir einen Zwischenschritt – statt ein Ergebnis zu
            riskieren, das dir in drei Wochen abbricht. Diese Ehrlichkeit ist
            der Grund, warum Kundinnen aus ganz Bielefeld und bis nach Herford
            und Gütersloh zu uns kommen.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Balayage-Preise bei HAARWERK
          </h2>
          <ul className="mt-5 divide-y divide-sand-200 overflow-hidden rounded-3xl bg-white/60">
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Balayage komplett</h3>
                <p className="text-sm text-warmgray-500">inkl. Glossing, Pflege & Föhnen · ca. 3 Std.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 160 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Balayage-Auffrischung</h3>
                <p className="text-sm text-warmgray-500">für bestehende HAARWERK-Balayage · ca. 2 Std.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 120 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Glossing zwischendurch</h3>
                <p className="text-sm text-warmgray-500">Farbauffrischung & Glanz · ca. 45 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 45 €</p>
            </li>
          </ul>
          <p className="mt-4 text-sm text-warmgray-500">
            Endpreis je nach Haarlänge und Aufwand – verbindliche Auskunft vor
            der Behandlung. Alle Preise inkl. MwSt. Mehr auf der{" "}
            <Link href="/services" className="underline hover:text-terra-600">Preisliste</Link>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Häufige Fragen zur Balayage
          </h2>
          <div className="mt-6">
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <div className="mt-12">
          <CtaBanner
            title="Bereit für deinen Farbverlauf?"
            text="Sichere dir deinen Balayage-Termin bei Lena oder Miriam – oder schick uns vorab ein Foto für eine ehrliche Einschätzung."
            whatsappMessage="Hallo! Ich interessiere mich für eine Balayage in Bielefeld."
          />
        </div>
      </article>
    </>
  );
}
