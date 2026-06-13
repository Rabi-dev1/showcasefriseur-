"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { team } from "@/lib/team";
import { site } from "@/lib/site";
import { CalendarIcon, CheckIcon, ClockIcon } from "./icons";

type BookableService = {
  name: string;
  price: string;
  duration: string;
};

const bookableServices: BookableService[] = [
  { name: "Damenhaarschnitt", price: "ab 52 €", duration: "60 Min." },
  { name: "Herrenhaarschnitt", price: "ab 36 €", duration: "45 Min." },
  { name: "Schnitt & Bart", price: "ab 49 €", duration: "60 Min." },
  { name: "Balayage", price: "ab 160 €", duration: "3 Std." },
  { name: "Strähnen", price: "ab 95 €", duration: "2 Std." },
  { name: "Coloration", price: "ab 68 €", duration: "90 Min." },
  { name: "Glossing", price: "ab 45 €", duration: "45 Min." },
  { name: "Hochsteckfrisur", price: "ab 75 €", duration: "75 Min." },
];

const steps = ["Leistung", "Stylist:in", "Datum", "Uhrzeit", "Bestätigen"] as const;

const weekdayFormat = new Intl.DateTimeFormat("de-DE", { weekday: "short" });
const dayFormat = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "short" });
const fullDateFormat = new Intl.DateTimeFormat("de-DE", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Nächste 14 Öffnungstage (geschlossen: Sonntag & Montag). */
function getBookableDays(): Date[] {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  while (days.length < 14) {
    const weekday = cursor.getDay();
    if (weekday !== 0 && weekday !== 1) {
      days.push(new Date(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

/** Deterministisch "ausgebuchte" Slots, damit die Demo lebendig wirkt. */
function getTimeSlots(date: Date): { time: string; available: boolean }[] {
  const isSaturday = date.getDay() === 6;
  const start = 9;
  const end = isSaturday ? 15 : 18;
  const slots: { time: string; available: boolean }[] = [];
  for (let hour = start; hour <= end; hour++) {
    for (const minutes of [0, 30]) {
      if (hour === end && minutes === 30) continue;
      const seed = (date.getDate() * 7 + hour * 3 + minutes) % 5;
      slots.push({
        time: `${String(hour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`,
        available: seed !== 0,
      });
    }
  }
  return slots;
}

export default function BookingWizard() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<BookableService | null>(null);
  const [stylistId, setStylistId] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const days = useMemo(getBookableDays, []);
  const slots = useMemo(() => (date ? getTimeSlots(date) : []), [date]);

  const availableTeam = useMemo(() => {
    if (!service) return team;
    const matching = team.filter((m) =>
      m.bookableFor.some((s) => service.name.includes(s) || s.includes(service.name))
    );
    return matching.length > 0 ? matching : team;
  }, [service]);

  const stylist = team.find((m) => m.id === stylistId) ?? null;

  const reset = () => {
    setStep(0);
    setService(null);
    setStylistId(null);
    setDate(null);
    setTime(null);
    setConfirmed(false);
  };

  if (confirmed && service && stylist && date && time) {
    return (
      <div className="rounded-3xl bg-cream p-6 text-center sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-200 text-olive-900">
          <CheckIcon className="h-8 w-8" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-olive-900 sm:text-3xl">
          Termin angefragt – wir freuen uns auf dich!
        </h3>
        <p className="mx-auto mt-3 max-w-md text-warmgray-700">
          <strong className="text-ink">{service.name}</strong> bei{" "}
          <strong className="text-ink">{stylist.name}</strong> am{" "}
          <strong className="text-ink">{fullDateFormat.format(date)}</strong> um{" "}
          <strong className="text-ink">{time} Uhr</strong>.
        </p>
        <p className="mx-auto mt-4 max-w-md rounded-2xl bg-sand-100 px-4 py-3 text-sm text-warmgray-700">
          Dies ist eine Demo-Buchung – es wurde kein echter Termin reserviert.
          In der Live-Version erhältst du jetzt eine Bestätigung per E-Mail und SMS.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-terra-600/35 px-7 py-3 font-medium text-olive-900 hover:bg-sand-100"
        >
          Weitere Buchung testen
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-cream p-4 sm:p-8">
      {/* Fortschritt */}
      <ol className="mb-6 flex items-center justify-between gap-1" aria-label="Buchungsschritte">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 flex-col items-center gap-1.5">
            <span
              aria-current={i === step ? "step" : undefined}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                i < step
                  ? "bg-sage-500 text-cream"
                  : i === step
                    ? "bg-terra-600 text-cream"
                    : "bg-sand-200 text-warmgray-500"
              }`}
            >
              {i < step ? <CheckIcon className="h-4 w-4" /> : i + 1}
            </span>
            <span
              className={`hidden text-xs sm:block ${
                i === step ? "font-medium text-olive-900" : "text-warmgray-500"
              }`}
            >
              {label}
            </span>
          </li>
        ))}
      </ol>

      {/* Schritt 1: Leistung */}
      {step === 0 && (
        <div>
          <h3 className="font-display text-xl font-semibold text-olive-900">
            Welche Leistung darf es sein?
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {bookableServices.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => {
                  setService(s);
                  setStylistId(null);
                  setStep(1);
                }}
                className={`flex min-h-14 items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                  service?.name === s.name
                    ? "border-terra-600 bg-terra-100/60"
                    : "border-sand-200 bg-white/60 hover:border-sand-300 hover:bg-sand-100/70"
                }`}
              >
                <span>
                  <span className="block font-medium text-ink">{s.name}</span>
                  <span className="text-xs text-warmgray-500">{s.duration}</span>
                </span>
                <span className="text-sm font-semibold text-terra-600">{s.price}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Schritt 2: Stylist:in */}
      {step === 1 && (
        <div>
          <h3 className="font-display text-xl font-semibold text-olive-900">
            Bei wem möchtest du buchen?
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {availableTeam.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setStylistId(m.id);
                  setStep(2);
                }}
                className={`flex min-h-16 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                  stylistId === m.id
                    ? "border-terra-600 bg-terra-100/60"
                    : "border-sand-200 bg-white/60 hover:border-sand-300 hover:bg-sand-100/70"
                }`}
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                  <Image src={m.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-medium text-ink">{m.name}</span>
                  <span className="text-xs text-warmgray-500">{m.speciality}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Schritt 3: Datum */}
      {step === 2 && (
        <div>
          <h3 className="font-display text-xl font-semibold text-olive-900">
            Wann passt es dir?
          </h3>
          <p className="mt-1 text-sm text-warmgray-500">
            Sonntags und montags haben wir geschlossen.
          </p>
          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
            {days.map((d) => {
              const isSelected = date?.toDateString() === d.toDateString();
              return (
                <button
                  key={d.toISOString()}
                  type="button"
                  onClick={() => {
                    setDate(d);
                    setTime(null);
                    setStep(3);
                  }}
                  className={`flex min-h-16 flex-col items-center justify-center rounded-2xl border py-2 transition-colors ${
                    isSelected
                      ? "border-terra-600 bg-terra-100/60"
                      : "border-sand-200 bg-white/60 hover:border-sand-300 hover:bg-sand-100/70"
                  }`}
                >
                  <span className="text-xs uppercase text-warmgray-500">
                    {weekdayFormat.format(d)}
                  </span>
                  <span className="text-sm font-semibold text-ink">{dayFormat.format(d)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Schritt 4: Uhrzeit */}
      {step === 3 && date && (
        <div>
          <h3 className="font-display text-xl font-semibold text-olive-900">
            Freie Zeiten am {fullDateFormat.format(date)}
          </h3>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                disabled={!slot.available}
                onClick={() => {
                  setTime(slot.time);
                  setStep(4);
                }}
                className={`min-h-12 rounded-xl border text-sm font-medium transition-colors ${
                  time === slot.time
                    ? "border-terra-600 bg-terra-100/60 text-olive-900"
                    : slot.available
                      ? "border-sand-200 bg-white/60 text-ink hover:border-sand-300 hover:bg-sand-100/70"
                      : "cursor-not-allowed border-transparent bg-sand-100 text-warmgray-300 line-through"
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Schritt 5: Bestätigen */}
      {step === 4 && service && stylist && date && time && (
        <div>
          <h3 className="font-display text-xl font-semibold text-olive-900">
            Fast geschafft – bitte prüfe deine Buchung
          </h3>
          <dl className="mt-4 space-y-3 rounded-2xl bg-white/60 p-5">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-warmgray-500">Leistung</dt>
              <dd className="text-right font-medium text-ink">
                {service.name}{" "}
                <span className="text-sm text-terra-600">({service.price})</span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-warmgray-500">Stylist:in</dt>
              <dd className="font-medium text-ink">{stylist.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-1.5 text-sm text-warmgray-500">
                <CalendarIcon className="h-4 w-4" /> Datum
              </dt>
              <dd className="text-right font-medium text-ink">{fullDateFormat.format(date)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-1.5 text-sm text-warmgray-500">
                <ClockIcon className="h-4 w-4" /> Uhrzeit
              </dt>
              <dd className="font-medium text-ink">{time} Uhr</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-sand-200 pt-3">
              <dt className="text-sm text-warmgray-500">Salon</dt>
              <dd className="text-right text-sm text-ink">
                {site.name}, {site.address.street}, {site.address.zip} {site.address.city}
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => setConfirmed(true)}
            className="mt-5 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-terra-600 px-7 py-3.5 text-base font-medium text-cream transition-colors hover:bg-terra-700"
          >
            <CheckIcon className="h-5 w-5" />
            Termin verbindlich anfragen
          </button>
          <p className="mt-3 text-center text-xs text-warmgray-500">
            Kostenlos stornierbar bis 24 Stunden vor dem Termin.
          </p>
        </div>
      )}

      {/* Zurück-Navigation */}
      {step > 0 && (
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-warmgray-700 hover:bg-sand-100"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m15 18-6-6 6-6" />
          </svg>
          Zurück
        </button>
      )}
    </div>
  );
}
