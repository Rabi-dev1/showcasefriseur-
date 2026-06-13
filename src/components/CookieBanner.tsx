"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "haarwerk-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  const decide = (value: "all" | "essential") => {
    localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie-Hinweis"
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-lg rounded-3xl border border-sand-200 bg-cream p-5 shadow-xl lg:bottom-6 lg:right-6 lg:left-auto"
    >
      <p className="font-display text-lg font-semibold text-olive-900">Cookies bei HAARWERK</p>
      <p className="mt-2 text-sm leading-relaxed text-warmgray-700">
        Wir verwenden technisch notwendige Cookies sowie – mit deiner Zustimmung –
        Cookies zur anonymen Reichweitenmessung und für die Google-Maps-Einbindung.
        Details findest du in unserer{" "}
        <Link href="/cookies" className="underline hover:text-terra-600">
          Cookie-Richtlinie
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => decide("all")}
          className="min-h-12 flex-1 rounded-full bg-olive-700 px-5 text-sm font-medium text-cream hover:bg-olive-900"
        >
          Alle akzeptieren
        </button>
        <button
          type="button"
          onClick={() => decide("essential")}
          className="min-h-12 flex-1 rounded-full border border-olive-700/30 px-5 text-sm font-medium text-olive-900 hover:bg-sand-100"
        >
          Nur notwendige
        </button>
      </div>
    </div>
  );
}
