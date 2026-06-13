"use client";

import { useState } from "react";
import Link from "next/link";
import { serviceCategories } from "@/lib/services";
import { CalendarIcon } from "./icons";

/**
 * Kategorie-Tabs für die Leistungsübersicht auf der Startseite.
 * Schaltet client-seitig ohne Neuladen um; sanfte Einblendung pro Panel.
 */
export default function ServicesTabs() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id);
  const active =
    serviceCategories.find((cat) => cat.id === activeId) ?? serviceCategories[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Leistungskategorie wählen"
        className="flex flex-wrap gap-2"
      >
        {serviceCategories.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            id={`tab-${cat.id}`}
            aria-selected={cat.id === activeId}
            aria-controls={`panel-${cat.id}`}
            onClick={() => setActiveId(cat.id)}
            className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              cat.id === activeId
                ? "bg-terra-600 text-cream shadow-md shadow-terra-600/20"
                : "bg-sand-100 text-ink hover:bg-sand-200"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-5 animate-[fadeIn_0.25s_ease-out]"
      >
        <p className="max-w-2xl text-sm text-warmgray-700">{active.intro}</p>
        <ul className="mt-4 divide-y divide-sand-200 overflow-hidden rounded-3xl bg-white/60">
          {active.items.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7"
            >
              <div>
                <p className="font-semibold text-ink">{item.name}</p>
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
        <Link
          href="/#termin"
          className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-terra-600 px-6 py-3 text-sm font-semibold text-cream shadow-lg shadow-terra-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-terra-700"
        >
          <CalendarIcon className="h-4 w-4" />
          {active.title}-Termin buchen
        </Link>
      </div>
    </div>
  );
}
