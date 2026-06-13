# HAARWERK – Premium Friseursalon Bielefeld (Showcase)

High-End Demo-Website für einen modernen Premium-Friseursalon in Bielefeld.
Gebaut mit **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4** –
mobile-first, im warmen Premium-Look (Karamell-, Gold- und Terracotta-Töne)
und konsequent auf Conversion (Terminbuchungen) optimiert. Die komplette
Farbpalette ist zentral in `src/app/globals.css` (`@theme`) editierbar.

> **Hinweis:** Dies ist eine Showcase-/Demo-Seite. Alle Namen, Kontaktdaten,
> Bewertungen und Bilder sind Beispieldaten bzw. illustrative Platzhalter.

## Schnellstart

```bash
npm install
npm run dev      # Entwicklung: http://localhost:3000
npm run build    # Produktions-Build
npm start        # Produktions-Server
```

## Seitenstruktur

| Route | Inhalt |
| --- | --- |
| `/` | Startseite: Hero, USPs, Vorher/Nachher-Slider, Leistungen, Team, **5-Schritt-Terminbuchung**, Bewertungen, FAQ, Karte |
| `/services` | Komplette Leistungs- & Preisliste mit Sprungankern |
| `/ueber-uns` | Salon-Geschichte, Werte, Team mit Bios |
| `/kontakt` | Kontaktformular (mit Validierung), WhatsApp, FAQ, Anfahrt mit Google Maps |
| `/friseur-bielefeld` | SEO-Landingpage (allgemein, ~1000 Wörter) |
| `/balayage-bielefeld` | SEO-Landingpage Balayage |
| `/herrenhaarschnitt-bielefeld` | SEO-Landingpage Herren |
| `/haarfaerbung-bielefeld` | SEO-Landingpage Coloration/Farbkorrektur |
| `/impressum`, `/datenschutz`, `/cookies` | Rechtliches (Muster, als Demo gekennzeichnet) |

## Conversion-Elemente

- **Sticky-CTA-Leiste** (mobil): Anrufen · WhatsApp · Termin buchen – auf jeder Seite
- **5-Schritt-Buchungs-Wizard** (Leistung → Stylist:in → Datum → Uhrzeit → Bestätigung) mit echten State-Changes
- Click-to-Call, WhatsApp-Deeplinks mit vorbefüllten Nachrichten, „Route planen"-Button
- CTA-Banner auf jeder Unterseite, Social Proof (als Beispielbewertungen gekennzeichnet)

## SEO

- `sitemap.xml` & `robots.txt` (generiert via `src/app/sitemap.ts` / `robots.ts`)
- Canonical URLs, Open Graph & Twitter Cards auf allen Seiten (`src/lib/seo.ts`)
- Build-generiertes OG-Image (`src/app/opengraph-image.tsx`)
- JSON-LD: **HairSalon/LocalBusiness**, **FAQPage**, **BreadcrumbList** (`src/lib/schema.ts`)

## Anpassen für einen echten Salon

1. **Stammdaten** zentral in `src/lib/site.ts` ändern (Name, Adresse, Telefon, Domain, Öffnungszeiten).
2. **Preise/Leistungen** in `src/lib/services.ts`, **Team** in `src/lib/team.ts`, **FAQs** in `src/lib/faqs.ts`.
3. **Bilder ersetzen:** Die Platzhalter in `public/images/` durch echte Fotos austauschen. Der Vorher/Nachher-Slider lädt bereits optimierte `.jpg`-Dateien (4:5-Format) aus `public/images/before-after/` – einfach überschreiben. Die JPG-Platzhalter lassen sich mit `npm run images:before-after` aus den SVG-Vorlagen neu generieren. Die `next/image`-Komponenten übernehmen Lazy Loading und Größenoptimierung automatisch.
4. **Buchung & Formular anbinden:** `BookingWizard.tsx` und `ContactForm.tsx` sind voll funktionsfähige Frontends; für den Live-Betrieb an ein Buchungssystem (z. B. Treatwell, Planity, eigene API) bzw. einen Mail-Endpoint anschließen.
5. **Rechtstexte** (Impressum/Datenschutz/Cookies) juristisch prüfen lassen.

## Performance

- Statisch vorgerenderte Seiten (App Router), kein clientseitiges Daten-Fetching
- `next/font` mit `display: swap` (Fraunces für Headlines + Nunito Sans für Fließtext)
- Bilder über `next/image` (Lazy Loading, responsive `sizes`), Maps-iframe lazy
- Minimale Client-Bundles: Nur interaktive Komponenten (`"use client"`) hydratisieren
