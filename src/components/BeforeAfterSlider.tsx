"use client";

import { useId, useState } from "react";
import Image from "next/image";

export type BeforeAfterCase = {
  id: string;
  label: string;
  description: string;
  before: string;
  after: string;
};

const cases: BeforeAfterCase[] = [
  {
    id: "balayage",
    label: "Balayage",
    description: "Von flachem Braun zu sonnengeküssten Verläufen",
    before: "/images/before-after/balayage-vorher.svg",
    after: "/images/before-after/balayage-nachher.svg",
  },
  {
    id: "farbkorrektur",
    label: "Farbkorrektur",
    description: "Gelbstich raus, gleichmäßiges Beige-Blond rein",
    before: "/images/before-after/farbkorrektur-vorher.svg",
    after: "/images/before-after/farbkorrektur-nachher.svg",
  },
  {
    id: "herrenschnitt",
    label: "Herrenhaarschnitt",
    description: "Vom Wildwuchs zum präzisen Fade",
    before: "/images/before-after/herrenschnitt-vorher.svg",
    after: "/images/before-after/herrenschnitt-nachher.svg",
  },
  {
    id: "langhaar",
    label: "Langhaar-Styling",
    description: "Mehr Schwung, Glanz und gesunde Spitzen",
    before: "/images/before-after/langhaar-vorher.svg",
    after: "/images/before-after/langhaar-nachher.svg",
  },
];

function Slider({ item }: { item: BeforeAfterCase }) {
  const [position, setPosition] = useState(50);
  const sliderId = useId();

  return (
    <figure>
      <div className="relative aspect-[4/5] select-none overflow-hidden rounded-3xl">
        <Image
          src={item.after}
          alt={`${item.label} – Nachher (Beispielbild)`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
          className="object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.before}
            alt={`${item.label} – Vorher (Beispielbild)`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
            className="object-cover"
          />
        </div>

        {/* Trennlinie mit Griff */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-cream shadow-[0_0_12px_rgba(0,0,0,0.25)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-olive-900 shadow-md">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </div>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-cream">
          Vorher
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-olive-700/85 px-3 py-1 text-xs font-medium text-cream">
          Nachher
        </span>

        {/* Unsichtbarer Range-Slider über dem gesamten Bild: groß, touch-freundlich, barrierefrei */}
        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Vorher-Nachher-Vergleich: ${item.label}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-center">
        <span className="font-display text-lg font-semibold text-olive-900">{item.label}</span>
        <span className="block text-sm text-warmgray-700">{item.description}</span>
      </figcaption>
    </figure>
  );
}

export default function BeforeAfterSlider() {
  const [active, setActive] = useState(cases[0]);

  return (
    <div>
      {/* Auswahl der Verwandlung */}
      <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Verwandlung auswählen">
        {cases.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={active.id === item.id}
            onClick={() => setActive(item)}
            className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              active.id === item.id
                ? "bg-olive-700 text-cream"
                : "bg-sand-100 text-ink hover:bg-sand-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-md">
        <Slider key={active.id} item={active} />
      </div>

      <p className="mt-5 text-center text-xs text-warmgray-500">
        Illustrative Beispielbilder zur Demonstration – ziehe den Regler, um zu vergleichen.
      </p>
    </div>
  );
}
