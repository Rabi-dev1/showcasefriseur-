"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "./icons";

type FormData = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  privacy: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialData: FormData = {
  name: "",
  email: "",
  phone: "",
  topic: "Terminanfrage",
  message: "",
  privacy: false,
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (data.name.trim().length < 2) {
    errors.name = "Bitte gib deinen Namen an.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = "Bitte gib eine gültige E-Mail-Adresse an.";
  }
  if (data.phone.trim() !== "" && !/^[+\d][\d\s\-/()]{5,}$/.test(data.phone.trim())) {
    errors.phone = "Bitte gib eine gültige Telefonnummer an (oder lass das Feld leer).";
  }
  if (data.message.trim().length < 10) {
    errors.message = "Bitte beschreibe dein Anliegen in mindestens 10 Zeichen.";
  }
  if (!data.privacy) {
    errors.privacy = "Bitte bestätige die Datenschutzhinweise.";
  }
  return errors;
}

const inputClasses =
  "w-full rounded-2xl border border-sand-300 bg-white/70 px-4 py-3.5 text-base text-ink placeholder:text-warmgray-500 focus:border-sage-500 focus:outline-none";

export default function ContactForm() {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-sage-100 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-500 text-cream">
          <CheckIcon className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-olive-900">
          Danke, {data.name.trim().split(" ")[0]}!
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-warmgray-700">
          Deine Nachricht ist angekommen. Wir melden uns in der Regel noch am
          selben Werktag bei dir.
        </p>
        <p className="mx-auto mt-4 max-w-sm rounded-2xl bg-cream px-4 py-3 text-xs text-warmgray-500">
          Demo-Hinweis: In dieser Showcase-Version wird keine echte Nachricht
          versendet.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Name *
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClasses}
            placeholder="Vor- und Nachname"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-sm text-terra-600">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            E-Mail *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClasses}
            placeholder="du@beispiel.de"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-terra-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
            Telefon <span className="font-normal text-warmgray-500">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClasses}
            placeholder="0521 …"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-sm text-terra-600">{errors.phone}</p>
          )}
        </div>
        <div>
          <label htmlFor="topic" className="mb-1.5 block text-sm font-medium text-ink">
            Anliegen
          </label>
          <select
            id="topic"
            value={data.topic}
            onChange={(e) => update("topic", e.target.value)}
            className={inputClasses}
          >
            <option>Terminanfrage</option>
            <option>Beratung zu Farbe / Balayage</option>
            <option>Brautstyling / Anlass</option>
            <option>Gutschein</option>
            <option>Sonstiges</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Deine Nachricht *
        </label>
        <textarea
          id="message"
          rows={5}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClasses}
          placeholder="Erzähl uns kurz, worum es geht – z. B. Wunschtermin, Haarlänge, aktuelle Farbe …"
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm text-terra-600">{errors.message}</p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={data.privacy}
            onChange={(e) => update("privacy", e.target.checked)}
            aria-invalid={!!errors.privacy}
            aria-describedby={errors.privacy ? "privacy-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-[#4f5a40]"
          />
          <span className="text-sm text-warmgray-700">
            Ich habe die{" "}
            <a href="/datenschutz" className="underline hover:text-terra-600">
              Datenschutzhinweise
            </a>{" "}
            gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung
            der Anfrage einverstanden. *
          </span>
        </label>
        {errors.privacy && (
          <p id="privacy-error" className="mt-1.5 text-sm text-terra-600">{errors.privacy}</p>
        )}
      </div>

      <button
        type="submit"
        className="flex min-h-13 w-full items-center justify-center rounded-full bg-olive-700 px-7 py-3.5 text-base font-medium text-cream transition-colors hover:bg-olive-900 sm:w-auto"
      >
        Nachricht senden
      </button>
    </form>
  );
}
