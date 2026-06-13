import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import TeamGrid from "@/components/TeamGrid";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Über uns & Team – Dein Friseur-Team in Bielefeld",
  description:
    "Lerne das HAARWERK-Team kennen: Vier Stylist:innen mit Leidenschaft für ehrliche Beratung, Balayage, Barbering und Brautstyling – seit 2017 in der Bielefelder Altstadt.",
  path: "/ueber-uns",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Über uns & Team", path: "/ueber-uns" },
];

const values = [
  {
    title: "Ehrlichkeit vor Umsatz",
    text: "Wenn eine Behandlung deinem Haar gerade nicht guttut, sagen wir es dir – auch wenn das heißt, dass du an dem Tag weniger bei uns ausgibst. Dieses Vertrauen zahlt sich für beide Seiten aus.",
  },
  {
    title: "Zeit statt Fließband",
    text: "Wir takten unsere Termine bewusst großzügig. Niemand sitzt bei uns mit halbfertiger Farbe und schlechtem Gewissen, weil schon drei Leute warten.",
  },
  {
    title: "Handwerk, das bleibt",
    text: "Das gesamte Team bildet sich mehrmals im Jahr weiter – von Schnitttechniken bis Farbtrends. Was wir empfehlen, haben wir selbst gelernt, geübt und für gut befunden.",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-4 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl font-semibold text-olive-900 sm:text-5xl">
              Schön, dass du da bist.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-warmgray-700">
              HAARWERK gibt es seit 2017 – gegründet von Lena Hartmann, die
              nach Lehr- und Wanderjahren in Hamburg und Düsseldorf zurück in
              ihre Heimatstadt Bielefeld wollte. Die Idee war simpel: ein
              Salon, in den man gern geht. Ohne Zeitdruck, ohne
              Verkaufsgespräche, ohne das Gefühl, nur eine Nummer im
              Terminkalender zu sein.
            </p>
            <p className="mt-4 leading-relaxed text-warmgray-700">
              Heute sind wir zu viert – und viele unserer Kund:innen begleiten
              uns seit dem ersten Jahr. Manche kommen aus der Nachbarschaft
              rund um den Alten Markt, andere fahren extra aus Herford,
              Gütersloh oder dem Bielefelder Süden zu uns. Das ehrt uns. Und
              es verpflichtet: Jeder Termin soll sich lohnen.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/images/salon-interior.svg"
              alt="Der HAARWERK-Salon in der Bielefelder Altstadt (Beispielbild)"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Werte */}
        <section className="mt-16 lg:mt-24">
          <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
            Woran du uns messen kannst
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl bg-white/60 p-6">
                <h3 className="font-display text-xl font-semibold text-olive-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-warmgray-700">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mt-16 lg:mt-24">
          <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
            Unser Team
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-warmgray-700">
            Menschen buchen Menschen – deshalb stellen wir uns richtig vor.
            Such dir aus, wer am besten zu dir passt.
          </p>
          <div className="mt-10">
            <TeamGrid withBio />
          </div>
        </section>

        <div className="mt-16">
          <CtaBanner
            title="Lust, uns kennenzulernen?"
            text="Der erste Termin ist der wichtigste – wir nehmen uns extra Zeit für deine Beratung. Buche online oder ruf kurz durch."
          />
        </div>
      </div>
    </>
  );
}
