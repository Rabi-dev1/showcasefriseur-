import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} – Premium Friseursalon in Bielefeld`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open-Graph-Bild im Salon-Look – wird zur Build-Zeit generiert
 * und für Twitter Cards mitverwendet.
 */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #faf6ef 0%, #e7dcc9 60%, #d4dac9 100%)",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            color: "#ad6749",
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Premium Friseursalon · Bielefeld
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 132,
            fontWeight: 700,
            color: "#3a4230",
            letterSpacing: 10,
          }}
        >
          HAARWERK
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 34,
            color: "#5c564d",
          }}
        >
          Deine Auszeit vom Alltag – Balayage · Schnitt · Farbe
        </div>
        <div
          style={{
            marginTop: 38,
            display: "flex",
            alignItems: "center",
            padding: "16px 42px",
            borderRadius: 999,
            background: "#4f5a40",
            color: "#faf6ef",
            fontSize: 30,
          }}
        >
          Jetzt Termin online buchen
        </div>
      </div>
    ),
    size
  );
}
