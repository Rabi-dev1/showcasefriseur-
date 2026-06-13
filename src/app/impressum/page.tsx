import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Impressum",
    description: "Impressum der HAARWERK Friseursalon Demo-Website (Bielefeld).",
    path: "/impressum",
  }),
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
      <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Impressum", path: "/impressum" }]} />
      <h1 className="mt-4 font-display text-4xl font-semibold text-olive-900">Impressum</h1>

      <div className="mt-6 rounded-2xl bg-terra-100 px-5 py-4 text-sm text-terra-700">
        <strong>Demo-Hinweis:</strong> Dies ist eine Showcase-Website. Alle
        Unternehmensangaben, Namen und Kontaktdaten sind fiktive Beispieldaten
        und dienen ausschließlich der Demonstration.
      </div>

      <div className="prose mt-8 max-w-none space-y-6 text-warmgray-700">
        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">Angaben gemäß § 5 DDG</h2>
          <p className="mt-3 leading-relaxed">
            {site.legalName}
            <br />
            {site.address.street}
            <br />
            {site.address.zip} {site.address.city}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">Kontakt</h2>
          <p className="mt-3 leading-relaxed">
            Telefon: {site.phoneDisplay}
            <br />
            E-Mail: {site.email}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">Umsatzsteuer-ID</h2>
          <p className="mt-3 leading-relaxed">
            Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:
            <br />
            DE 000 000 000 (Beispielangabe)
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">Aufsichtsbehörde / Kammer</h2>
          <p className="mt-3 leading-relaxed">
            Mitglied der Handwerkskammer Ostwestfalen-Lippe zu Bielefeld
            (Beispielangabe). Berufsbezeichnung: Friseurmeisterin (verliehen in
            der Bundesrepublik Deutschland).
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="mt-3 leading-relaxed">
            Lena Hartmann (Beispielangabe)
            <br />
            {site.address.street}, {site.address.zip} {site.address.city}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">Streitschlichtung</h2>
          <p className="mt-3 leading-relaxed">
            Die Europäische Kommission stellt eine Plattform zur
            Online-Streitbeilegung (OS) bereit. Wir sind nicht bereit oder
            verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </section>
      </div>
    </div>
  );
}
