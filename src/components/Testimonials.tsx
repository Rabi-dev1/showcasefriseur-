import { site } from "@/lib/site";
import { StarIcon } from "./icons";

type Testimonial = {
  name: string;
  area: string;
  service: string;
  text: string;
  stars: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Carina M.",
    area: "Bielefeld-Mitte",
    service: "Balayage",
    stars: 5,
    text: "Ich war vorher bei drei anderen Salons und nie wirklich zufrieden. Lena hat sich eine halbe Stunde Zeit für die Beratung genommen, bevor überhaupt Farbe angerührt wurde. Das Ergebnis ist genau das, was ich mir vorgestellt habe – natürlich und pflegeleicht.",
  },
  {
    name: "Thomas K.",
    area: "Schildesche",
    service: "Herrenhaarschnitt",
    stars: 5,
    text: "Endlich ein Friseur, bei dem ich nicht jedes Mal neu erklären muss, wie ich meine Haare will. Jonas merkt sich das einfach. Termin online gebucht, pünktlich drangekommen, nach 40 Minuten wieder draußen. Genau so soll das sein.",
  },
  {
    name: "Aylin D.",
    area: "Brackwede",
    service: "Farbkorrektur",
    stars: 5,
    text: "Nach einem missglückten Blondierungs-Versuch zuhause hatte ich orangene Haare und Panik vor der Hochzeit meiner Schwester. Miriam hat ehrlich gesagt, was machbar ist – und in zwei Sitzungen alles gerettet. Ich fahre dafür gerne quer durch Bielefeld.",
  },
  {
    name: "Stefanie & Jan R.",
    area: "Gütersloh",
    service: "Brautstyling",
    stars: 5,
    text: "Sophie hat mein Brautstyling gemacht, inklusive Probetermin drei Wochen vorher. Am Hochzeitstag war sie um 7 Uhr da, total ruhig und gut gelaunt. Die Frisur hat bis 3 Uhr nachts gehalten. Absolute Empfehlung!",
  },
  {
    name: "Michael B.",
    area: "Bielefeld-Senne",
    service: "Schnitt & Bart",
    stars: 4,
    text: "Sehr entspannter Laden, kein Gedränge, guter Kaffee. Der Schnitt war top, beim Bart hätte ich mir etwas mehr Zeit gewünscht – wurde beim nächsten Termin aber direkt berücksichtigt. So geht man mit Feedback um.",
  },
  {
    name: "Henrike L.",
    area: "Bielefeld-Heepen",
    service: "Damenhaarschnitt",
    stars: 5,
    text: "Ich gehe seit zwei Jahren ins HAARWERK und wurde noch nie enttäuscht. Was ich besonders schätze: Es wird einem nichts aufgeschwatzt. Kein 'Sie bräuchten unbedingt noch dieses Treatment' – einfach ehrliche Arbeit.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`h-4 w-4 ${i < count ? "text-terra-500" : "text-sand-300"}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <div>
      {/* Gesamtbewertung */}
      <div className="mx-auto mb-10 flex max-w-sm flex-col items-center rounded-3xl bg-white/60 px-8 py-6 text-center">
        <p className="font-display text-5xl font-semibold text-olive-900">
          {site.rating.value.toLocaleString("de-DE", { minimumFractionDigits: 1 })}
        </p>
        <div className="mt-2 flex gap-1" aria-label="4,9 von 5 Sternen">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} className="h-6 w-6 text-terra-500" />
          ))}
        </div>
        <p className="mt-2 text-sm text-warmgray-700">
          von 5 Sternen · {site.rating.count} Bewertungen
        </p>
        <p className="mt-1 text-xs text-warmgray-500">
          Demo-Daten zur Veranschaulichung
        </p>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <li
            key={t.name}
            className="flex flex-col rounded-3xl bg-white/60 p-6"
          >
            <Stars count={t.stars} />
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-warmgray-700">
              „{t.text}“
            </blockquote>
            <footer className="mt-4 border-t border-sand-200 pt-3">
              <p className="text-sm font-semibold text-ink">{t.name}</p>
              <p className="text-xs text-warmgray-500">
                {t.service} · {t.area} · Beispielbewertung
              </p>
            </footer>
          </li>
        ))}
      </ul>
    </div>
  );
}
