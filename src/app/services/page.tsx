import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { serviceCategories } from "@/lib/services";

export const metadata: Metadata = buildMetadata({
  title: "Leistungen & Preise – Friseur in Bielefeld",
  description:
    "Alle Leistungen & Preise im Überblick: Damen- und Herrenhaarschnitte, Balayage, Strähnen, Coloration, Hochsteckfrisuren und Brautstyling bei HAARWERK in Bielefeld. Transparent und fair.",
  path: "/services",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Leistungen & Preise", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 font-display text-4xl font-semibold text-olive-900 sm:text-5xl">
          Leistungen & Preise
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-warmgray-700">
          Ehrliche Preise, kein Kleingedrucktes: Alle Schnitte enthalten
          Beratung, Wäsche und Finish. Bei Farbleistungen nennen wir dir den
          genauen Preis immer <em>vor</em> der Behandlung – abgestimmt auf
          Haarlänge, Haardichte und Aufwand.
        </p>

        {/* Sprunganker für mobile Nutzer */}
        <nav aria-label="Kategorien" className="mt-8 flex flex-wrap gap-2">
          {serviceCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="min-h-11 rounded-full bg-sand-100 px-5 py-2.5 text-sm font-medium text-ink hover:bg-sand-200"
            >
              {cat.title}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-14">
          {serviceCategories.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-24">
              <h2 className="font-display text-3xl font-semibold text-olive-900">
                {cat.title}
              </h2>
              <p className="mt-2 max-w-2xl text-warmgray-700">{cat.intro}</p>
              <ul className="mt-6 divide-y divide-sand-200 overflow-hidden rounded-3xl bg-white/60">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7"
                  >
                    <div>
                      <h3 className="font-medium text-ink">{item.name}</h3>
                      <p className="text-sm text-warmgray-500">
                        {item.description} · {item.duration}
                      </p>
                    </div>
                    <p className="shrink-0 font-display text-xl font-semibold text-terra-600">
                      {item.price}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-sm text-warmgray-500">
          Alle Preise inkl. MwSt. Längere Haare, höhere Haardichte oder
          zusätzliche Produkte können den Preis beeinflussen – das besprechen
          wir transparent in der Beratung. Kinder bis 12 Jahre: Schnitt ab 18 €
          (Di–Fr).
        </p>

        <div className="mt-14">
          <CtaBanner
            title="Nicht sicher, was dein Haar braucht?"
            text="Komm auf einen Kaffee vorbei oder schick uns ein Foto per WhatsApp – wir beraten dich kostenlos und unverbindlich, bevor du buchst."
            whatsappMessage="Hallo HAARWERK-Team! Ich hätte gern eine kurze Beratung zu euren Leistungen."
          />
        </div>
      </div>
    </>
  );
}
