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
  title: "Haarfärbung Bielefeld – Coloration, Glossing & Farbkorrektur | HAARWERK",
  description:
    "Haare färben in Bielefeld: schonende Colorationen ab 68 €, Glossing, Grauabdeckung & professionelle Farbkorrekturen. Ammoniakreduziert & typgerecht – jetzt Termin buchen.",
  path: "/haarfaerbung-bielefeld",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Haarfärbung Bielefeld", path: "/haarfaerbung-bielefeld" },
];

const faqs: Faq[] = [
  {
    question: "Wie schädlich ist Haarefärben wirklich?",
    answer:
      "Moderne Salon-Colorationen sind deutlich schonender als ihr Ruf – vorausgesetzt, sie werden fachgerecht angewendet. Wir arbeiten mit ammoniakreduzierten Produkten, stimmen die Auszugsstärke auf deinen Haarzustand ab und schützen die Struktur bei Aufhellungen mit Bond-Buildern. Drogerie-Färbungen zuhause sind meist die größere Belastung, weil Dosierung und Einwirkzeit selten passen.",
  },
  {
    question: "Deckt ihr graue Haare zuverlässig ab?",
    answer:
      "Ja – und zwar so, dass es natürlich aussieht. Je nach Grau-Anteil empfehlen wir eine deckende Coloration, eine weichere Tönung oder gezielte Strähnen, die das Grau elegant einblenden statt es zu verstecken. Der herauswachsende Ansatz fällt so deutlich weniger auf.",
  },
  {
    question: "Was kostet eine Haarfärbung in Bielefeld bei HAARWERK?",
    answer:
      "Eine Ansatzfarbe oder Vollcoloration beginnt bei 68 €, ein Glossing bei 45 €, Foliensträhnen bei 95 € und eine Balayage bei 160 € – jeweils inklusive Pflege und Föhnen. Farbkorrekturen kalkulieren wir individuell nach einer kostenlosen Erstberatung, weil der Aufwand stark variiert.",
  },
  {
    question: "Ich habe mir die Haare selbst gefärbt und es ist schiefgegangen. Könnt ihr das retten?",
    answer:
      "In den allermeisten Fällen ja – unsere Color-Direktorin Miriam ist auf Farbkorrekturen spezialisiert. Wichtig: Bitte nicht mit weiteren Selbstversuchen nachbessern, das macht es meist schlimmer. Schick uns ein Foto per WhatsApp; wir sagen dir ehrlich, was machbar ist, wie viele Sitzungen es braucht und was es kostet.",
  },
  {
    question: "Kann ich beim Färbe-Termin direkt schneiden lassen?",
    answer:
      "Sehr gern – die Kombination aus Farbe und Schnitt ist sogar ideal, weil die Farbe auf den fertigen Schnitt abgestimmt wird. Wähle bei der Online-Buchung einfach beide Leistungen aus oder vermerke den Wunsch im Kommentarfeld.",
  },
];

export default function HaarfaerbungBielefeldPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />

        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-olive-900 sm:text-5xl">
          Haarfärbung in Bielefeld: Farbe, die zu dir passt – nicht umgekehrt
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-warmgray-700">
          Eine gute Haarfarbe erkennt man daran, dass niemand fragt, wo du
          gefärbt hast – sondern alle sagen, wie gut du aussiehst. Genau dafür
          mischen wir bei HAARWERK in der Bielefelder Altstadt jede Farbe
          individuell an: abgestimmt auf Hautton, Augenfarbe, Ausgangshaar und
          die Zeit, die du morgens wirklich investieren willst.
        </p>

        <div className="mt-7 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
          <BookButton label="Farb-Termin buchen" />
          <WhatsAppButton
            label="Farbberatung per WhatsApp"
            message="Hallo! Ich interessiere mich für eine Haarfärbung und hätte gern eine kurze Beratung."
          />
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Unsere Färbe-Techniken im Überblick
          </h2>

          <h3 className="mt-6 font-display text-2xl font-semibold text-olive-900">
            Coloration & Ansatzfarbe
          </h3>
          <p className="mt-3 leading-relaxed text-warmgray-700">
            Die klassische Coloration ist die Wahl für satte, gleichmäßige
            Farben und zuverlässige Grauabdeckung. Wir arbeiten mit
            ammoniakreduzierten Farbserien, die die Kopfhaut schonen und das
            Haar glänzen lassen. Bei regelmäßigen Ansatzfärbungen empfehlen wir
            einen Rhythmus von vier bis sechs Wochen – viele Stammkundinnen aus
            Bielefeld buchen ihren Folgetermin direkt an der Kasse.
          </p>

          <h3 className="mt-6 font-display text-2xl font-semibold text-olive-900">
            Glossing & Tönung
          </h3>
          <p className="mt-3 leading-relaxed text-warmgray-700">
            Du willst keine dauerhafte Veränderung, aber mehr Glanz, einen
            wärmeren Ton oder weniger Gelbstich? Ein Glossing legt sich wie ein
            Farbfilm um das Haar, wäscht sich über Wochen sanft heraus und ist
            die perfekte Auffrischung zwischen zwei Farbterminen – auch nach
            einer <Link href="/balayage-bielefeld" className="underline hover:text-terra-600">Balayage</Link>.
          </p>

          <h3 className="mt-6 font-display text-2xl font-semibold text-olive-900">
            Strähnen & Highlights
          </h3>
          <p className="mt-3 leading-relaxed text-warmgray-700">
            Feine Foliensträhnen bringen Licht und Dimension ins Haar – von
            dezenten Babylights bis zu kontrastreichen Akzenten. In der
            Beratung klären wir, ob Strähnen oder eine Freihand-Balayage besser
            zu deinem Stil und Pflegeaufwand passen.
          </p>

          <h3 className="mt-6 font-display text-2xl font-semibold text-olive-900">
            Farbkorrektur – unsere Königsdisziplin
          </h3>
          <p className="mt-3 leading-relaxed text-warmgray-700">
            Orangestich nach der Drogerie-Blondierung, fleckige Längen,
            zu dunkel geratene Tönung: Unsere Color-Direktorin Miriam Öztürk
            hat in den letzten Jahren hunderte Farbunfälle korrigiert – manche
            Kundinnen kommen dafür extra aus Herford, Gütersloh und dem
            gesamten Bielefelder Umland. Wichtig zu wissen: Eine seriöse
            Farbkorrektur beginnt mit einer ehrlichen Analyse. Manchmal geht
            alles in einer Sitzung, manchmal braucht dein Haar zwei Termine
            mit Aufbau-Pflege dazwischen. Wir sagen dir vorher genau, was dich
            erwartet – inklusive Festpreis.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Preise für Farbleistungen
          </h2>
          <ul className="mt-5 divide-y divide-sand-200 overflow-hidden rounded-3xl bg-white/60">
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Coloration / Ansatzfarbe</h3>
                <p className="text-sm text-warmgray-500">inkl. Pflege & Föhnen · ca. 90 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 68 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Glossing / Tönung</h3>
                <p className="text-sm text-warmgray-500">Farbauffrischung mit Glanz · ca. 45 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 45 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Strähnen / Foliensträhnen</h3>
                <p className="text-sm text-warmgray-500">fein oder kontrastreich · ca. 2 Std.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 95 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Farbkorrektur</h3>
                <p className="text-sm text-warmgray-500">nach kostenloser Erstberatung · individuell</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">auf Anfrage</p>
            </li>
          </ul>
          <p className="mt-4 text-sm text-warmgray-500">
            Endpreis je nach Haarlänge und Aufwand – verbindlich vor der
            Behandlung. Alle Leistungen auf der{" "}
            <Link href="/services" className="underline hover:text-terra-600">Preisliste</Link>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Gut zu wissen vor deinem Färbe-Termin
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-warmgray-700">
            <li>
              Komm gern mit ungewaschenem Haar – ein bis zwei Tage alte Haare
              sind ideal, der natürliche Talgfilm schützt die Kopfhaut.
            </li>
            <li>
              Bring Fotos deiner Wunschfarbe mit. „Aschblond“ bedeutet für
              jede:n etwas anderes – Bilder schaffen Klarheit.
            </li>
            <li>
              Erzähl uns von früheren Färbungen, auch von Henna oder
              Drogerieprodukten. Das ist keine Beichte, sondern Chemie: Alte
              Farbschichten beeinflussen das Ergebnis.
            </li>
            <li>
              Plane genug Zeit ein und genieße sie – Kaffee, Tee und gute
              Zeitschriften stehen bereit.
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Häufige Fragen zur Haarfärbung
          </h2>
          <div className="mt-6">
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <div className="mt-12">
          <CtaBanner
            title="Zeit für deine neue Farbe?"
            text="Buche deinen Farb-Termin online oder hol dir vorab eine ehrliche Einschätzung per WhatsApp – mit Foto geht's am schnellsten."
            whatsappMessage="Hallo! Ich möchte mir die Haare färben lassen und hätte gern eine Beratung."
          />
        </div>
      </article>
    </>
  );
}
