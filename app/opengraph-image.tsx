import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Horizon B2B — Leads LinkedIn pour fondateurs B2B";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#6338DE",
          padding: "80px 96px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Background radial glows */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(600px 500px at 90% 10%, rgba(255,255,255,0.1), transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(500px 400px at 10% 90%, rgba(79,17,255,0.5), transparent 60%)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              background: "rgba(255,255,255,0.15)",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 900,
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            H
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.01em",
            }}
          >
            Horizon B2B
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          Devenez la référence
          <br />
          <span style={{ color: "#C4ACFF" }}>qu'on appelle.</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.85)",
            lineHeight: 1.5,
            marginBottom: 48,
            maxWidth: 720,
          }}
        >
          3–5 leads qualifiés par mois sur LinkedIn — sans cold pitch,
          sans prospection à froid.
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 48 }}>
          {[
            { value: "+7 ans", label: "d'expertise LinkedIn B2B" },
            { value: "3–5 leads", label: "qualifiés / mois" },
            { value: "+60 ★★★★★", label: "avis 5 étoiles" },
          ].map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#5EFFC6",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.value}
              </span>
              <span style={{ fontSize: 15, color: "rgba(255,255,255,0.6)" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom tag */}
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 96,
            fontSize: 16,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.05em",
          }}
        >
          MONTRÉAL · QUÉBEC
        </div>
      </div>
    ),
    { ...size }
  );
}
