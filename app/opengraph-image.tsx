import { ImageResponse } from "next/og";

/* Image d'aperçu affichée quand le lien du portfolio est partagé (LinkedIn, courriel, messageries). */
export const alt = "Cédric Kaze Ngangue — Développeur full-stack senior, Montréal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const stat = (n: string, l: string) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ fontSize: 48, fontWeight: 800, color: "#ffcc1f" }}>{n}</div>
      <div style={{ fontSize: 24, color: "#9fb0cc" }}>{l}</div>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e1a33",
          color: "#f2f5fa",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#ffcc1f",
              color: "#0e1a33",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            CK
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, color: "#52d6a0" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#52d6a0" }} />
            Disponible à Montréal · résident permanent
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>Cédric Kaze</div>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05, color: "#ffcc1f" }}>Ngangue</div>
          <div style={{ fontSize: 34, color: "#9fb0cc", marginTop: 24 }}>
            Développeur full-stack senior · TypeScript, React, Node.js
          </div>
        </div>

        <div style={{ display: "flex", gap: 72, borderTop: "2px solid rgba(159,176,204,0.18)", paddingTop: 28 }}>
          {stat("30 000+", "utilisateurs servis")}
          {stat("22 pays", "paiements mobile money")}
          {stat("24/7", "en production")}
        </div>
      </div>
    ),
    size,
  );
}
