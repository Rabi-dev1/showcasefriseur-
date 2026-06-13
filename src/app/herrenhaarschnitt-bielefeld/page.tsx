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
  title: "Herrenhaarschnitt Bielefeld – präzise Schnitte & Bartpflege | HAARWERK",
  description:
    "Herrenhaarschnitt in Bielefeld ab 36 €: präzise Fades, klassische Schnitte & Bartpflege mit Online-Termin statt Wartezimmer. Zentral am Jahnplatz – jetzt Termin buchen.",
  path: "/herrenhaarschnitt-bielefeld",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Herrenhaarschnitt Bielefeld", path: "/herrenhaarschnitt-bielefeld" },
];

const faqs: Faq[] = [
  {
    question: "Was kostet ein Herrenhaarschnitt bei euch?",
    answer:
      "Der klassische Herrenhaarschnitt mit Beratung, Wäsche und Styling kostet ab 36 €. Ein reiner Maschinenschnitt liegt bei 24 €, das Kombi-Paket aus Schnitt und Bartpflege ab 49 €. Alle Preise stehen fest – keine Überraschungen an der Kasse.",
  },
  {
    question: "Muss ich einen Termin machen oder kann ich einfach vorbeikommen?",
    answer:
      "Beides geht. Mit Online-Termin kommst du garantiert ohne Wartezeit dran – die Buchung dauert keine Minute. Spontan vorbeischauen klappt oft auch, besonders dienstags bis donnerstags vormittags. Samstags empfehlen wir dringend einen Termin.",
  },
  {
    question: "Wie schnell bin ich wieder draußen?",
    answer:
      "Für einen Herrenhaarschnitt planen wir etwa 45 Minuten ein – inklusive Beratung, Wäsche und Styling. Ein Maschinenschnitt dauert rund 25 Minuten, Schnitt plus Bart etwa eine Stunde. Wir takten so, dass du pünktlich drankommst und nicht gehetzt wirst.",
  },
  {
    question: "Macht ihr auch Skin Fades und moderne Schnitte?",
    answer:
      "Ja. Jonas, unser Barber, beherrscht das ganze Spektrum: Skin Fade, Low/Mid/High Fade, Crop, Side Part, klassischer Scherenschnitt. Bring gern ein Referenzfoto mit – oder lass dich beraten, welcher Schnitt zu Kopfform und Haaransatz passt.",
  },
  {
    question: "Schneidet ihr auch Jungs?",
    answer:
      "Klar – Kinder und Jugendliche bis 12 Jahre schneiden wir dienstags bis freitags ab 18 €. Vormittags ist es am ruhigsten, und einen Kakao gibt es aufs Haus.",
  },
];

export default function HerrenhaarschnittBielefeldPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />

        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-olive-900 sm:text-5xl">
          Herrenhaarschnitt in Bielefeld: präzise, ehrlich, ohne Wartemarke
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-warmgray-700">
          Es gibt zwei Sorten von Friseurbesuchen für Männer: das schnelle
          Durchschleusen mit Nummernzettel – und den Termin, nach dem der
          Schnitt auch in Woche drei noch sitzt. Bei HAARWERK in der
          Bielefelder Altstadt bekommst du Letzteres: einen Herrenhaarschnitt
          vom Barber, mit festem Termin, fairen Preisen und einer Beratung, die
          sich dein Gesicht und deinen Haarwuchs wirklich anschaut.
        </p>

        <div className="mt-7 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
          <BookButton label="Termin bei Jonas buchen" />
          <CallButton />
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Warum Männer aus ganz Bielefeld zu uns kommen
          </h2>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Unser Barber Jonas Brinkmann verbindet klassisches
            Barbering-Handwerk mit modernen Schnitttechniken. Heißt konkret:
            saubere Übergänge statt sichtbarer Maschinen-Kanten, Konturen mit
            ruhiger Hand und ein Blick dafür, welcher Schnitt zu Kopfform,
            Haaransatz und Alltag passt. Wer einmal erklärt hat, wie er seine
            Haare mag, muss es beim nächsten Termin nicht wiederholen – Jonas
            merkt sich das.
          </p>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Dazu kommt die Lage: {site.address.street}, vier Minuten vom Jahnplatz.
            Viele Kunden kommen in der Mittagspause aus den Büros der Innenstadt
            oder nach Feierabend – dienstags bis freitags haben wir bis 19 Uhr
            geöffnet. Mit Online-Termin bist du nach 45 Minuten wieder draußen,
            frisch geschnitten statt abgefertigt.
          </p>

          <h3 className="mt-8 font-display text-2xl font-semibold text-olive-900">
            Vom klassischen Scherenschnitt bis zum Skin Fade
          </h3>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Egal ob zeitloser Side Part, texturierter Crop, Buzz Cut oder ein
            sauber gezogener Skin Fade – wir schneiden, was zu dir passt. Und
            wenn du es nicht genau benennen kannst: kein Problem. Bring ein
            Foto mit oder beschreib einfach, was dich an deinem aktuellen
            Schnitt stört. Der Rest ist unser Job. Zum Abschluss zeigen wir dir,
            wie du den Schnitt zuhause mit wenig Aufwand stylst – mit Produkten,
            die du brauchst, nicht mit Produkten, die wir loswerden wollen.
          </p>

          <h3 className="mt-8 font-display text-2xl font-semibold text-olive-900">
            Bartpflege mit Messer-Finish
          </h3>
          <p className="mt-4 leading-relaxed text-warmgray-700">
            Ein gepflegter Bart ist Präzisionsarbeit. Wir trimmen auf die
            richtige Länge, ziehen die Konturen an Wangen und Hals sauber nach
            und schließen mit pflegendem Bartöl ab. Am beliebtesten ist das
            Kombi-Paket „Schnitt & Bart“ – eine Stunde, ein Termin, komplett
            fertig. Viele buchen es als festen Rhythmus alle vier Wochen.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Preise für Herren
          </h2>
          <ul className="mt-5 divide-y divide-sand-200 overflow-hidden rounded-3xl bg-white/60">
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Herrenhaarschnitt</h3>
                <p className="text-sm text-warmgray-500">Beratung, Wäsche, Schnitt, Styling · ca. 45 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 36 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Schnitt & Bart</h3>
                <p className="text-sm text-warmgray-500">Haarschnitt + Bartkonturen mit Messer-Finish · ca. 60 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 49 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Maschinenschnitt</h3>
                <p className="text-sm text-warmgray-500">Eine Schnittlänge, inkl. Konturen · ca. 25 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">24 €</p>
            </li>
            <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <h3 className="font-medium text-ink">Bartpflege</h3>
                <p className="text-sm text-warmgray-500">Trimmen, Konturen, Bartöl · ca. 20 Min.</p>
              </div>
              <p className="font-display text-xl font-semibold text-terra-600">ab 19 €</p>
            </li>
          </ul>
          <p className="mt-4 text-sm text-warmgray-500">
            Alle Preise inkl. MwSt. Die komplette Übersicht findest du auf der{" "}
            <Link href="/services" className="underline hover:text-terra-600">Preisliste</Link>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Häufige Fragen zum Herrenhaarschnitt
          </h2>
          <div className="mt-6">
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <div className="mt-12">
          <CtaBanner
            title="Nächster Schnitt fällig?"
            text="Buch dir deinen festen Slot bei Jonas – online in unter einer Minute. Feierabend-Termine bis 19 Uhr, samstags bis 16 Uhr."
            whatsappMessage="Hallo! Ich hätte gern einen Termin für einen Herrenhaarschnitt."
          />
        </div>
      </article>
    </>
  );
}
