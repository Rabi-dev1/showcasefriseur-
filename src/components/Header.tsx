"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { CalendarIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/services", label: "Leistungen & Preise" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <Link
          href="/"
          className="font-display text-2xl font-semibold tracking-wide text-olive-900 lg:text-3xl"
          onClick={() => setOpen(false)}
        >
          HAARWERK
          <span className="ml-2 hidden text-sm font-normal tracking-normal text-warmgray-500 sm:inline">
            Bielefeld
          </span>
        </Link>

        {/* Desktop-Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-terra-600 ${
                pathname === item.href ? "text-terra-600" : "text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#termin"
            className="inline-flex items-center gap-2 rounded-full bg-olive-700 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-olive-900"
          >
            <CalendarIcon className="h-4 w-4" />
            Termin buchen
          </Link>
        </nav>

        {/* Mobile: Anruf-Shortcut + Menü-Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${site.phone}`}
            aria-label={`Anrufen: ${site.phoneDisplay}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-100 text-olive-900"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile-Menü */}
      {open && (
        <nav
          className="border-t border-sand-200 bg-cream px-4 pb-6 pt-2 lg:hidden"
          aria-label="Mobile Navigation"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3.5 text-lg ${
                    pathname === item.href
                      ? "bg-sand-100 font-medium text-terra-600"
                      : "text-ink hover:bg-sand-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#termin"
            onClick={() => setOpen(false)}
            className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-olive-700 px-6 py-3.5 text-base font-medium text-cream"
          >
            <CalendarIcon className="h-5 w-5" />
            Termin online buchen
          </Link>
        </nav>
      )}
    </header>
  );
}
