import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import MapSection from "@/components/MapSection";
import { CallButton, WhatsAppButton } from "@/components/cta";
import { kontaktFaqs } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Kontakt & Anfahrt – Friseur in der Bielefelder Altstadt",
  description:
    `So erreichst du ${site.name} in ${site.address.city}: ${site.address.street}, ${site.address.zip} ${site.address.city} – Telefon, WhatsApp, Kontaktformular, Öffnungszeiten und Anfahrt mit Karte. Wir antworten meist am selben Tag.`,
  path: "/kontakt",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Kontakt & Anfahrt", path: "/kontakt" },
];

export default function KontaktPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(kontaktFaqs)]} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 font-display text-4xl font-semibold text-olive-900 sm:text-5xl">
          Kontakt & Anfahrt
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-warmgray-700">
          Am schnellsten erreichst du uns telefonisch oder per WhatsApp –
          während der Öffnungszeiten antworten wir meist innerhalb von 30
          Minuten. Für alles andere gibt es das Kontaktformular.
        </p>

        <div className="mt-6 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
          <CallButton />
          <WhatsAppButton />
        </div>

        {/* Formular */}
        <section className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-olive-900">
              Schreib uns eine Nachricht
            </h2>
            <p className="mt-2 max-w-md text-warmgray-700">
              Egal ob Terminwunsch, Farb-Beratung oder Gutschein-Frage – wir
              melden uns in der Regel noch am selben Werktag.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold text-olive-900">
              Häufige Fragen zum Besuch
            </h2>
            <div className="mt-6">
              <FaqAccordion faqs={kontaktFaqs} />
            </div>
          </div>
        </section>

        {/* Karte */}
        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-olive-900">
            Anfahrt
          </h2>
          <p className="mt-2 max-w-2xl text-warmgray-700">
            Du findest uns in der Altstadt zwischen Altem Markt und Jahnplatz.
            Mit der Stadtbahn: Haltestelle Jahnplatz, dann 4 Minuten zu Fuß.
            Mit dem Auto: Parkhaus Kesselbrink, von dort sind es 3 Minuten.
          </p>
          <div className="mt-6">
            <MapSection />
          </div>
        </section>
      </div>
    </>
  );
}
