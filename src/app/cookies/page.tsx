import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Cookie-Richtlinie",
    description: "Cookie-Richtlinie der HAARWERK Friseursalon Demo-Website (Bielefeld).",
    path: "/cookies",
  }),
  robots: { index: false, follow: true },
};

const cookieRows = [
  {
    name: "haarwerk-cookie-consent",
    purpose: "Speichert deine Entscheidung im Cookie-Banner (lokal im Browser).",
    type: "Technisch notwendig",
    duration: "Unbegrenzt (localStorage)",
  },
  {
    name: "Google Maps (Drittanbieter)",
    purpose: "Darstellung der Anfahrtskarte; setzt ggf. eigene Cookies von Google.",
    type: "Funktional / Drittanbieter",
    duration: "Gemäß Google-Richtlinien",
  },
];

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
      <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Cookies", path: "/cookies" }]} />
      <h1 className="mt-4 font-display text-4xl font-semibold text-olive-900">
        Cookie-Richtlinie
      </h1>

      <div className="mt-6 rounded-2xl bg-terra-100 px-5 py-4 text-sm text-terra-700">
        <strong>Demo-Hinweis:</strong> Muster-Richtlinie für eine
        Showcase-Website – vor echtem Einsatz bitte individuell prüfen.
      </div>

      <div className="mt-8 space-y-8 text-warmgray-700">
        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">Was sind Cookies?</h2>
          <p className="mt-3 leading-relaxed">
            Cookies sind kleine Textdateien, die beim Besuch einer Website in
            deinem Browser gespeichert werden. Sie helfen dabei, Einstellungen
            zu merken oder Funktionen bereitzustellen. Diese Website kommt
            bewusst mit einem Minimum aus: Es gibt kein Werbe-Tracking und
            keine Weitergabe von Daten zu Marketingzwecken.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">
            Welche Cookies und Speichertechnologien nutzen wir?
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-sand-300 text-ink">
                  <th className="py-2.5 pr-4 font-semibold">Name</th>
                  <th className="py-2.5 pr-4 font-semibold">Zweck</th>
                  <th className="py-2.5 pr-4 font-semibold">Kategorie</th>
                  <th className="py-2.5 font-semibold">Speicherdauer</th>
                </tr>
              </thead>
              <tbody>
                {cookieRows.map((row) => (
                  <tr key={row.name} className="border-b border-sand-200 align-top">
                    <td className="py-3 pr-4 font-medium text-ink">{row.name}</td>
                    <td className="py-3 pr-4">{row.purpose}</td>
                    <td className="py-3 pr-4">{row.type}</td>
                    <td className="py-3">{row.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-olive-900">
            Wie kannst du deine Auswahl ändern?
          </h2>
          <p className="mt-3 leading-relaxed">
            Deine Entscheidung aus dem Cookie-Banner kannst du jederzeit
            zurücksetzen, indem du die Website-Daten in deinem Browser löschst
            (Einstellungen → Datenschutz → Browserdaten löschen). Beim nächsten
            Besuch erscheint der Banner erneut. Darüber hinaus kannst du
            Cookies in deinem Browser generell blockieren oder einschränken.
          </p>
        </section>
      </div>
    </div>
  );
}
