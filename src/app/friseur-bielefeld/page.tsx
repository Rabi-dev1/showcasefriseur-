import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import { BookButton, CallButton } from "@/components/cta";
import type { Faq } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Friseur Bielefeld – Dein Premium-Salon in der Altstadt | HAARWERK",
  description:
    "Auf der Suche nach einem guten Friseur in Bielefeld? HAARWERK in der Altstadt: ehrliche Beratung, faire Preise, Online-Buchung. 4 Min. vom Jahnplatz – jetzt Termin sichern.",
  path: "/friseur-bielefeld",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Friseur Bielefeld", path: "/friseur-bielefeld" },
];

const faqs: Faq[] = [
  {
    question: "Was kostet ein Friseurbesuch bei HAARWERK in Bielefeld?",
    answer:
      "Ein Damenhaarschnitt inklusive Beratung, Wäsche und Finish beginnt bei 52 €, ein Herrenhaarschnitt bei 36 €. Farbleistungen wie Balayage starten bei 160 €. Den exakten Preis nennen wir dir immer vor der Behandlung – ohne versteckte Aufschläge an der Kasse.",
  },
  {
    question: "Wie bekomme ich kurzfristig einen Termin?",
    answer:
      "Am schnellsten über unsere Online-Buchung: Dort siehst du alle freien Zeiten in Echtzeit, oft auch noch für denselben Tag. Dienstag- bis Donnerstagvormittag ist erfahrungsgemäß am meisten frei. Alternativ ruf einfach an – für kurze Schnitte finden wir fast immer eine Lücke.",
  },
  {
    question: "Liegt der Salon zentral? Wie komme ich hin?",
    answer:
      `Ja, wir sind mitten in der Bielefelder Altstadt: ${site.address.street}, zwischen Altem Markt und Jahnplatz. Mit der Stadtbahn steigst du am Jahnplatz aus und bist in 4 Minuten da. Mit dem Auto parkst du am besten im Parkhaus Kesselbrink, etwa 3 Gehminuten entfernt.`,
  },
  {
    question: "Schneidet ihr Damen und Herren?",
    answer:
      "Beides – und zwar mit gleicher Sorgfalt. Jonas ist unser Spezialist für Herrenschnitte und Bartpflege, Lena, Miriam und Sophie decken vom Kurzhaarschnitt über Balayage bis zur Hochsteckfrisur das komplette Spektrum ab. Auch Kinder bis 12 Jahre sind willkommen (Di–Fr, ab 18 €).",
  },
  {
    question: "Muss ich vorab bezahlen oder eine Anzahlung leisten?",
    answer:
      "Nein. Du zahlst ganz normal nach deinem Termin im Salon – bar oder mit Karte. Nur bei sehr umfangreichen Terminen wie Brautstyling-Paketen vereinbaren wir individuell eine Anzahlung, das besprechen wir aber immer persönlich mit dir.",
  },
];

export default function FriseurBielefeldPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />

        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-olive-900 sm:text-5xl">
          Friseur in Bielefeld: Dein Wohlfühlort im Herzen der Altstadt
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-warmgray-700">
          Du suchst einen Friseur in Bielefeld, bei dem du dich nicht wie eine
          Nummer fühlst? Dann bist du bei HAARWERK richtig. Seit 2017 schneiden,
          färben und stylen wir in der {site.address.street} – nur wenige Minuten vom
          Alten Markt entfernt. Ohne Fließband-Gefühl, ohne Aufschwatzen, dafür
          mit ehrlicher Beratung und einem Ergebnis, das auch zuhause noch sitzt.
        </p>

        <div className="mt-7 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
          <BookButton />
          <CallButton />
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Was einen guten Friseur in Bielefeld ausmacht
          </h2>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Bielefeld hat viele Friseursalons – vom 10-Minuten-Schnitt an der
            Bahnhofstraße bis zum Hochpreis-Studio. Wir glauben: Entscheidend
            ist nicht das Preisschild, sondern ob sich jemand wirklich mit
            deinem Haar beschäftigt. Deshalb beginnt bei uns jeder Termin mit
            einer Beratung, die diesen Namen verdient. Wir schauen uns
            Haarstruktur, Wuchsrichtung und deine Routine an – und sagen dir
            auch ehrlich, wenn ein Pinterest-Trend zu deinem Haar einfach nicht
            passt.
          </p>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Das Ergebnis dieser Arbeitsweise: Viele unserer Kund:innen kommen
            seit Jahren – aus der Altstadt und dem Westen genauso wie aus
            Schildesche, Brackwede, Heepen oder Sennestadt. Einige nehmen sogar
            den Weg aus Herford und Gütersloh auf sich. Für uns das schönste
            Kompliment, das es gibt.
          </p>

          <h3 className="mt-8 font-display text-2xl font-semibold text-olive-900">
            Unsere Leistungen im Überblick
          </h3>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Bei HAARWERK bekommst du das komplette Friseur-Handwerk unter einem
            Dach: <Link href="/services" className="underline hover:text-terra-600">Damen- und Herrenhaarschnitte</Link>,{" "}
            <Link href="/balayage-bielefeld" className="underline hover:text-terra-600">Balayage</Link>,
            Strähnen, <Link href="/haarfaerbung-bielefeld" className="underline hover:text-terra-600">Colorationen und Farbkorrekturen</Link>,
            Glossings, Pflege-Treatments sowie Hochsteckfrisuren und
            Brautstyling. Herren finden bei uns präzise Schnitte und klassische{" "}
            <Link href="/herrenhaarschnitt-bielefeld" className="underline hover:text-terra-600">Bartpflege</Link> –
            ganz ohne Wartezimmer-Atmosphäre.
          </p>

          <h3 className="mt-8 font-display text-2xl font-semibold text-olive-900">
            Faire, transparente Preise
          </h3>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Niemand mag Überraschungen an der Kasse. Deshalb findest du alle
            Preise offen auf unserer <Link href="/services" className="underline hover:text-terra-600">Preisliste</Link>:
            Damenhaarschnitt ab 52 €, Herrenhaarschnitt ab 36 €, Coloration ab
            68 €, Balayage ab 160 €. Bei aufwendigeren Farbleistungen hängt der
            Endpreis von Haarlänge und Aufwand ab – den exakten Betrag nennen
            wir dir immer, bevor wir anfangen. Versprochen.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Zentral gelegen: 4 Minuten vom Jahnplatz
          </h2>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Unser Salon liegt in der {site.address.street}, mitten in der Bielefelder
            Altstadt. Wenn du mit der Stadtbahn kommst, steigst du am Jahnplatz
            aus und bist in vier Minuten bei uns. Autofahrer:innen parken am
            entspanntesten im Parkhaus am Kesselbrink – von dort sind es etwa
            drei Gehminuten. Und wer den Termin mit einem Stadtbummel verbinden
            will: Der Alte Markt mit seinen Cafés liegt praktisch um die Ecke,
            die Sparrenburg ist einen schönen Spaziergang entfernt.
          </p>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Geöffnet haben wir dienstags bis freitags von 9 bis 19 Uhr und
            samstags von 9 bis 16 Uhr. Die langen Abendzeiten unter der Woche
            sind ideal, wenn du nach der Arbeit kommst – viele Berufstätige
            buchen den 17:30- oder 18:00-Uhr-Slot.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Termin buchen: online, telefonisch oder per WhatsApp
          </h2>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Am bequemsten buchst du über unsere{" "}
            <Link href="/#termin" className="underline hover:text-terra-600">Online-Terminbuchung</Link>:
            Leistung wählen, Wunsch-Stylist:in aussuchen, freien Slot anklicken
            – fertig in unter einer Minute, auch sonntagabends auf dem Sofa.
            Wer lieber spricht, ruft uns unter {site.phoneDisplay} an. Und für alle
            Zwischendurch-Fragen („Schafft ihr morgen noch einen Pony-Schnitt?“)
            sind wir per WhatsApp erreichbar – meist mit Antwort innerhalb von
            30 Minuten.
          </p>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Termine kannst du bis 24 Stunden vorher kostenlos verschieben oder
            stornieren. Das geht direkt über den Link in deiner
            Buchungsbestätigung – ganz ohne unangenehmes Telefonat.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Häufige Fragen zum Friseurbesuch in Bielefeld
          </h2>
          <div className="mt-6">
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <div className="mt-12">
          <CtaBanner
            title="Überzeug dich selbst"
            text="Der nächste freie Termin ist nur ein paar Klicks entfernt. Wir freuen uns auf dich – mit frischem Kaffee und ehrlicher Beratung."
          />
        </div>
      </article>
    </>
  );
}
