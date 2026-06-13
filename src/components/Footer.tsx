import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-cream-dark pb-28 lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marke */}
          <div>
            <p className="font-display text-2xl font-semibold text-olive-900">HAARWERK</p>
            <p className="mt-3 text-sm leading-relaxed text-warmgray-700">
              Dein Premium-Friseursalon im Herzen von Bielefeld – nur wenige
              Minuten vom Alten Markt entfernt. Schöne Haare, ehrliche Beratung,
              entspannte Atmosphäre.
            </p>
          </div>

          {/* Kontakt */}
          <div>
            <h2 className="font-display text-lg font-semibold text-olive-900">Kontakt</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-warmgray-700">
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage-700" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.zip} {site.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center gap-2 hover:text-terra-600"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0 text-sage-700" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-terra-600"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-sage-700" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 hover:text-terra-600"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-sage-700" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Öffnungszeiten */}
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-olive-900">
              <ClockIcon className="h-4 w-4 text-sage-700" />
              Öffnungszeiten
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-warmgray-700">
              {site.openingHours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4">
                  <span>{row.days}</span>
                  <span className={row.closed ? "text-warmgray-500" : "font-medium text-ink"}>
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Seiten */}
          <div>
            <h2 className="font-display text-lg font-semibold text-olive-900">Beliebte Seiten</h2>
            <ul className="mt-3 space-y-2 text-sm text-warmgray-700">
              <li><Link href="/services" className="hover:text-terra-600">Leistungen & Preise</Link></li>
              <li><Link href="/friseur-bielefeld" className="hover:text-terra-600">Friseur Bielefeld</Link></li>
              <li><Link href="/balayage-bielefeld" className="hover:text-terra-600">Balayage Bielefeld</Link></li>
              <li><Link href="/herrenhaarschnitt-bielefeld" className="hover:text-terra-600">Herrenhaarschnitt Bielefeld</Link></li>
              <li><Link href="/haarfaerbung-bielefeld" className="hover:text-terra-600">Haarfärbung Bielefeld</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sand-200 pt-6 text-xs text-warmgray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} · Friseursalon in{" "}
            {site.address.city}
          </p>
          <nav aria-label="Rechtliches" className="flex gap-5">
            <Link href="/impressum" className="hover:text-terra-600">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-terra-600">Datenschutz</Link>
            <Link href="/cookies" className="hover:text-terra-600">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
