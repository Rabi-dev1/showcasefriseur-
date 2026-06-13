import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Mobile Sticky-Leiste am unteren Bildschirmrand — die wichtigsten
 * Conversion-Aktionen sind damit auf jeder Seite einen Daumen-Tipp entfernt.
 * Auf Desktop ausgeblendet (dort übernimmt die Header-Navigation).
 */
export default function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-cream/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-md items-stretch gap-2">
        <a
          href={`tel:${site.phone}`}
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-olive-700/25 bg-cream text-sm font-medium text-olive-900"
        >
          <PhoneIcon className="h-4 w-4" />
          Anrufen
        </a>
        <a
          href={whatsappLink("Hallo HAARWERK-Team! Ich hätte gern einen Termin.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp schreiben"
          className="flex min-h-12 w-12 items-center justify-center rounded-full bg-sage-500 text-cream"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
        <Link
          href="/#termin"
          className="flex min-h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-olive-700 text-sm font-medium text-cream"
        >
          <CalendarIcon className="h-4 w-4" />
          Termin buchen
        </Link>
      </div>
    </div>
  );
}
