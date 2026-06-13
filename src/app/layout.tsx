import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import { hairSalonSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Premium Friseursalon in Bielefeld | Balayage, Schnitt & Farbe`,
    template: `%s | ${site.name} Bielefeld`,
  },
  description:
    "HAARWERK ist dein Premium-Friseursalon in der Bielefelder Altstadt: Balayage, Colorationen, Damen- & Herrenhaarschnitte. Jetzt online Termin buchen – nur wenige Minuten vom Alten Markt.",
  keywords: [
    "Friseur Bielefeld",
    "Friseursalon Bielefeld",
    "Balayage Bielefeld",
    "Haare färben Bielefeld",
    "Herrenfriseur Bielefeld",
  ],
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: `${site.name} – ${site.claim}`,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <JsonLd data={hairSalonSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCta />
        <CookieBanner />
      </body>
    </html>
  );
}
