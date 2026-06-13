import Link from "next/link";
import { BookButton } from "@/components/cta";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-7xl font-semibold text-sand-300">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-olive-900 sm:text-4xl">
        Diese Seite hat wohl einen neuen Schnitt bekommen
      </h1>
      <p className="mt-4 max-w-md text-warmgray-700">
        Die gesuchte Seite gibt es nicht (mehr). Kein Problem – dein nächster
        Termin ist trotzdem nur einen Klick entfernt.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <BookButton />
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-olive-700/30 px-7 py-3.5 font-medium text-olive-900 hover:bg-sand-100"
        >
          Zur Startseite
        </Link>
      </div>
    </div>
  );
}
