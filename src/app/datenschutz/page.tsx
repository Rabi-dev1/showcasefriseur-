import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Datenschutzerklärung",
    description: "Datenschutzerklärung der HAARWERK Friseursalon Demo-Website (Bielefeld).",
    path: "/datenschutz",
  }),
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
      <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Datenschutz", path: "/datenschutz" }]} />
      <h1 className="mt-4 font-display text-4xl font-semibold text-olive-900">
        Datenschutzerklärung
      </h1>

      <div className="mt-6 rounded-2xl bg-terra-100 px-5 py-4 text-sm text-terra-700">
        <strong>Demo-Hinweis:</strong> Dies ist eine Muster-Datenschutzerklärung
        für eine Showcase-Website. Sie ersetzt keine Rechtsberatung und muss
        vor einem echten Einsatz individuell angepasst und geprüft werden.
      </div>

      <div className="mt-8 space-y-8 text-warmgray-700">
        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">1. Verantwortliche Stelle</h2>
          <p className="mt-3 leading-relaxed">
            {site.legalName}, {site.address.street}, {site.address.zip}{" "}
            {site.address.city} – E-Mail: {site.email}, Telefon: {site.phoneDisplay}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">2. Hosting und Server-Logfiles</h2>
          <p className="mt-3 leading-relaxed">
            Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter
            automatisch Informationen in sogenannten Server-Logfiles (z. B.
            IP-Adresse, Datum und Uhrzeit des Zugriffs, Browsertyp). Diese
            Daten sind technisch erforderlich, um die Website auszuliefern und
            die Stabilität und Sicherheit zu gewährleisten (Art. 6 Abs. 1
            lit. f DSGVO).
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">3. Kontaktformular und Anfragen</h2>
          <p className="mt-3 leading-relaxed">
            Wenn du uns über das Kontaktformular, per E-Mail, Telefon oder
            WhatsApp kontaktierst, verarbeiten wir deine Angaben (Name,
            Kontaktdaten, Inhalt der Anfrage) ausschließlich zur Bearbeitung
            deines Anliegens (Art. 6 Abs. 1 lit. b DSGVO). Die Daten werden
            gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich
            sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">4. Online-Terminbuchung</h2>
          <p className="mt-3 leading-relaxed">
            Für die Online-Terminbuchung verarbeiten wir die von dir
            angegebenen Daten (gewünschte Leistung, Termin, Name,
            Kontaktdaten) zur Durchführung des Termins (Art. 6 Abs. 1 lit. b
            DSGVO). In dieser Demo-Version werden keine Buchungsdaten an einen
            Server übertragen oder gespeichert.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">5. Google Maps</h2>
          <p className="mt-3 leading-relaxed">
            Auf den Seiten „Kontakt“ und der Startseite binden wir Karten des
            Dienstes Google Maps (Google Ireland Limited) ein. Beim Laden der
            Karte werden Daten (u. a. deine IP-Adresse) an Google übertragen.
            Die Einbindung erfolgt auf Grundlage deiner Einwilligung bzw.
            unseres berechtigten Interesses an einer auffindbaren Anfahrt
            (Art. 6 Abs. 1 lit. a/f DSGVO). Details findest du in der
            Datenschutzerklärung von Google.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">6. WhatsApp-Kontakt</h2>
          <p className="mt-3 leading-relaxed">
            Wenn du uns über WhatsApp kontaktierst, gelten zusätzlich die
            Datenschutzbestimmungen von WhatsApp (Meta Platforms Ireland
            Limited). Nutze für sensible Anliegen gern alternativ Telefon oder
            E-Mail.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">7. Cookies</h2>
          <p className="mt-3 leading-relaxed">
            Informationen zu den eingesetzten Cookies und deinen
            Wahlmöglichkeiten findest du in unserer{" "}
            <a href="/cookies" className="underline hover:text-terra-600">Cookie-Richtlinie</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">8. Deine Rechte</h2>
          <p className="mt-3 leading-relaxed">
            Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
            (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der
            Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO)
            sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Außerdem
            kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren –
            zuständig für Nordrhein-Westfalen ist die Landesbeauftragte für
            Datenschutz und Informationsfreiheit NRW.
          </p>
        </section>
      </div>
    </div>
  );
}
