import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Wiederverwendbare Conversion-Buttons. Große Touch-Flächen (min. 48px Höhe),
 * ruhige Farben, klare Hierarchie: Buchen (primär), Anrufen & WhatsApp (sekundär).
 */

const baseClasses =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-medium transition-colors duration-200";

export function BookButton({
  className = "",
  label = "Termin online buchen",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Link
      href="/#termin"
      className={`${baseClasses} bg-olive-700 text-cream hover:bg-olive-900 ${className}`}
    >
      <CalendarIcon className="h-5 w-5" />
      {label}
    </Link>
  );
}

export function CallButton({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={`tel:${site.phone}`}
      className={`${baseClasses} border border-olive-700/30 bg-cream/80 text-olive-900 hover:bg-sand-100 ${className}`}
    >
      <PhoneIcon className="h-5 w-5" />
      {label ?? `Jetzt anrufen: ${site.phoneDisplay}`}
    </a>
  );
}

export function WhatsAppButton({
  className = "",
  label = "WhatsApp schreiben",
  message,
}: {
  className?: string;
  label?: string;
  message?: string;
}) {
  return (
    <a
      href={whatsappLink(
        message ??
          "Hallo HAARWERK-Team! Ich würde gern einen Termin vereinbaren."
      )}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} bg-sage-500 text-cream hover:bg-sage-700 ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}
