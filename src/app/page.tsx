import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import BookingWizard from "@/components/BookingWizard";
import FaqAccordion from "@/components/FaqAccordion";
import MapSection from "@/components/MapSection";
import Testimonials from "@/components/Testimonials";
import TeamGrid from "@/components/TeamGrid";
import ServicesTabs from "@/components/ServicesTabs";
import JsonLd from "@/components/JsonLd";
import { BookButton, CallButton, WhatsAppButton } from "@/components/cta";
import {
  ArrowRightIcon,
  CoffeeIcon,
  HeartIcon,
  LeafIcon,
  MapPinIcon,
  ScissorsIcon,
  StarIcon,
  UsersIcon,
} from "@/components/icons";
import { homeFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "HAARWERK – Premium Friseursalon in Bielefeld | Balayage, Schnitt & Farbe",
  description:
    "Dein Wohlfühlort im Herzen von Bielefeld: Balayage, Colorationen, Damen- & Herrenhaarschnitte in entspannter Atmosphäre. Jetzt online Termin buchen – nur wenige Minuten vom Alten Markt.",
  path: "/",
});

const usps = [
  {
    icon: UsersIcon,
    title: "Persönliche Beratung",
    text: "Vor jeder Behandlung nehmen wir uns Zeit für dich – dein Haar, dein Alltag, dein Stil. Erst dann greifen wir zur Schere.",
  },
  {
    icon: LeafIcon,
    title: "Hochwertige Produkte",
    text: "Salon-exklusive Pflege- und Farbserien, ammoniakreduziert und tierversuchsfrei. Gut zu deinem Haar, gut zur Kopfhaut.",
  },
  {
    icon: ScissorsIcon,
    title: "Individuelle Stylings",
    text: "Kein Schnitt von der Stange: Wir arbeiten mit deiner Haarstruktur, nicht gegen sie – damit es auch zuhause sitzt.",
  },
  {
    icon: HeartIcon,
    title: "Entspannte Atmosphäre",
    text: "Warmes Licht, leise Musik, keine Hektik. Viele Kund:innen sagen: Der Termin bei uns ist ihre Auszeit vom Alltag.",
  },
  {
    icon: MapPinIcon,
    title: "Zentrale Lage",
    text: "Mitten in der Bielefelder Altstadt, 4 Minuten vom Jahnplatz, Parkhaus Kesselbrink um die Ecke. Kurze Wege, kein Stress.",
  },
  {
    icon: CoffeeIcon,
    title: "Kostenlose Getränke",
    text: "Frischer Kaffee, Tee oder Wasser mit Minze – bei langen Farbterminen gern auch ein zweiter Nachschub.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.svg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-cream/30" />
        </div>
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[70vh]">
          <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-terra-600">
            <StarIcon className="h-4 w-4" />
            4,9 von 5 Sternen · Friseursalon Bielefeld
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-olive-900 sm:text-5xl lg:text-6xl">
            Deine Auszeit vom Alltag.
            <span className="block text-terra-600">Schöne Haare inklusive.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-warmgray-700">
            HAARWERK ist dein Wohlfühlort im Herzen von Bielefeld – nur wenige
            Minuten vom Alten Markt entfernt. Warmes Licht, frisch gebrühter
            Kaffee und Stylist:innen, die erst zuhören und dann zur Schere
            greifen.
          </p>
          <div className="mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
            <BookButton />
            <CallButton />
          </div>
          <ul className="mt-6 flex flex-wrap gap-2.5 text-sm text-olive-900">
            <li className="flex items-center gap-2 rounded-full bg-cream/80 px-4 py-2">
              <CoffeeIcon className="h-4 w-4 text-terra-600" />
              Kaffee aufs Haus
            </li>
            <li className="flex items-center gap-2 rounded-full bg-cream/80 px-4 py-2">
              <HeartIcon className="h-4 w-4 text-terra-600" />
              Beratung auf Augenhöhe
            </li>
            <li className="flex items-center gap-2 rounded-full bg-cream/80 px-4 py-2">
              <MapPinIcon className="h-4 w-4 text-terra-600" />
              Mitten in der Altstadt
            </li>
          </ul>
          <p className="mt-5 text-sm text-warmgray-500">
            Di–Fr 9–19 Uhr, Sa 9–16 Uhr · {site.address.street},{" "}
            {site.address.city}
          </p>
        </div>
      </section>

      {/* 2. Warum HAARWERK */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
          Warum HAARWERK?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-warmgray-700">
          Beliebt bei Kundinnen und Kunden aus ganz Bielefeld – und das hat
          Gründe, die du beim ersten Besuch spürst.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {usps.map((usp) => (
            <div key={usp.title} className="rounded-3xl bg-white/60 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-olive-900">
                <usp.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-olive-900">
                {usp.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-warmgray-700">{usp.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Vorher / Nachher */}
      <section className="bg-cream-dark py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
            Verwandlungen, die für sich sprechen
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-warmgray-700">
            Vom ersten Beratungsgespräch bis zum Finish – so sehen Ergebnisse
            aus, wenn man sich Zeit nimmt.
          </p>
          <div className="mt-10">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* 4. Leistungen & Preise */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
              Leistungen & Preise
            </h2>
            <p className="mt-3 max-w-xl text-warmgray-700">
              Transparente Preise, keine Überraschungen an der Kasse. Den
              genauen Preis besprechen wir immer vor der Behandlung.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-terra-600/30 px-5 py-2.5 text-sm font-medium text-olive-900 hover:bg-sage-100"
          >
            Alle Preise ansehen
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8">
          <ServicesTabs />
        </div>
      </section>

      {/* 5. Team */}
      <section className="bg-cream-dark py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
            Die Menschen hinter HAARWERK
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-warmgray-700">
            Vier Charaktere, eine Haltung: ehrliche Beratung und Handwerk, auf
            das man sich verlassen kann.{" "}
            <Link href="/ueber-uns" className="underline hover:text-terra-600">
              Mehr über uns
            </Link>
          </p>
          <div className="mt-10">
            <TeamGrid />
          </div>
        </div>
      </section>

      {/* 6. Terminbuchung */}
      <section id="termin" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
          Termin online buchen
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-warmgray-700">
          Wähle Leistung, Stylist:in und Wunschzeit – in unter einer Minute,
          rund um die Uhr. Lieber persönlich? Ruf uns einfach an.
        </p>
        <div className="mt-8 rounded-[2rem] bg-sand-100 p-2 sm:p-3">
          <BookingWizard />
        </div>
      </section>

      {/* 7. Social Proof */}
      <section className="bg-cream-dark py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
            Das sagen unsere Kund:innen
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-warmgray-700">
            Beispielbewertungen aus Bielefeld und Umgebung – so klingt
            Feedback, auf das wir hinarbeiten.
          </p>
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
          Häufige Fragen
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-warmgray-700">
          Deine Frage ist nicht dabei? Schreib uns einfach per WhatsApp – wir
          antworten meist innerhalb von 30 Minuten.
        </p>
        <div className="mt-8">
          <FaqAccordion faqs={homeFaqs} />
        </div>
        <div className="mt-6 text-center">
          <WhatsAppButton label="Frage per WhatsApp stellen" message="Hallo HAARWERK-Team! Ich habe eine kurze Frage:" />
        </div>
      </section>

      {/* 9. Karte & Kontakt */}
      <section className="bg-cream-dark py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
            Mitten in Bielefeld – leicht zu erreichen
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-warmgray-700">
            {site.address.street}, zwischen Altem Markt und Jahnplatz. Komm vorbei –
            wir freuen uns auf dich.
          </p>
          <div className="mt-10">
            <MapSection />
          </div>
        </div>
      </section>
    </>
  );
}
