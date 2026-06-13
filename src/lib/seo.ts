import type { Metadata } from "next";
import { site } from "./site";

type SeoInput = {
  title: string;
  description: string;
  /** Pfad mit führendem Slash, z. B. "/services" */
  path: string;
};

/**
 * Erzeugt vollständige Metadaten inkl. Canonical, Open Graph und Twitter Cards.
 */
export function buildMetadata({ title, description, path }: SeoInput): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: `${site.name} – ${site.claim}`,
      locale: "de_DE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
