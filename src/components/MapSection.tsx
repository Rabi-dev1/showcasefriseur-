import { mapsEmbedUrl, mapsRouteUrl, site, whatsappLink } from "@/lib/site";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Karte + Kontaktdaten + Öffnungszeiten als kombinierter Conversion-Block.
 * Das Maps-iframe lädt lazy, um die Core Web Vitals nicht zu belasten.
 */
export default function MapSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="overflow-hidden rounded-3xl lg:col-span-3">
        <iframe
          src={mapsEmbedUrl}
          title={`Google Maps: ${site.name}, ${site.address.street}, ${site.address.zip} ${site.address.city}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-72 w-full border-0 sm:h-96 lg:h-full lg:min-h-[420px]"
        />
      </div>

      <div className="flex flex-col gap-5 rounded-3xl bg-white/60 p-6 sm:p-8 lg:col-span-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-olive-900">
            <MapPinIcon className="h-5 w-5 text-sage-700" />
            So findest du uns
          </h3>
          <p className="mt-2 text-warmgray-700">
            {site.address.street}
            <br />
            {site.address.zip} {site.address.city}
          </p>
          <p className="mt-2 text-sm text-warmgray-500">
            Mitten in der Altstadt – 4 Minuten zu Fuß vom Jahnplatz, Parkhaus
            Kesselbrink um die Ecke.
          </p>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-olive-900">
            <ClockIcon className="h-5 w-5 text-sage-700" />
            Öffnungszeiten
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-warmgray-700">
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

        <div className="mt-auto space-y-2.5">
          <a
            href={mapsRouteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-olive-700 px-6 text-sm font-medium text-cream hover:bg-olive-900"
          >
            <MapPinIcon className="h-4 w-4" />
            Route planen
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${site.phone}`}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-olive-700/25 px-4 text-sm font-medium text-olive-900 hover:bg-sand-100"
            >
              <PhoneIcon className="h-4 w-4" />
              Anrufen
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-sage-500 px-4 text-sm font-medium text-cream hover:bg-sage-700"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="flex min-h-11 items-center justify-center gap-2 text-sm text-warmgray-700 hover:text-terra-600"
          >
            <MailIcon className="h-4 w-4" />
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
