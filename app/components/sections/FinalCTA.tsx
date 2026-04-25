"use client";

import { useRef, useState } from "react";
import { useInView } from "../../hooks/useInView";
import { useModal } from "../../contexts/ModalContext";

const CHECKS = ["Gratuit", "Sans engagement", "Réponse sous 24h"];

export default function FinalCTA() {
  const { ref, inView } = useInView(0.2);
  const { openModal } = useModal();

  // Backlight — tracks mouse position inside the card
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y, opacity: 1 });
  };
  const handleMouseLeave = () => setGlow(g => ({ ...g, opacity: 0 }));

  return (
    <section id="contact" style={{ padding: "60px 0 120px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        <div
          ref={(el) => {
            // Attach both refs
            (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
            (cardRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
          }}
          className="cta-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            background: "var(--primary)",
            color: "#fff",
            borderRadius: 28,
            padding: "80px 60px",
            position: "relative",
            overflow: "hidden",
            textAlign: "center",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0) scale(1)" : "translateY(24px) scale(0.98)",
            transition: "opacity .7s ease, transform .7s ease",
          }}
        >
          {/* Static background glows */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(600px 400px at 20% 0%, rgba(255,255,255,0.1), transparent 70%), radial-gradient(500px 300px at 80% 100%, rgba(79,17,255,0.5), transparent 70%)", pointerEvents: "none" }} aria-hidden="true" />

          {/* Backlight — follows mouse */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(94,255,198,0.18), transparent 65%)`,
              opacity: glow.opacity,
              transition: "opacity .4s ease",
            }}
          />

          <div style={{ position: "relative", zIndex: 2 }}>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.05, marginBottom: 20, textWrap: "balance" } as React.CSSProperties}>
              Prêt à devenir la référence{" "}
              <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "#E8D7FF" }}>de votre industrie ?</em>
            </h2>

            <p style={{ fontSize: 18, lineHeight: 1.55, color: "rgba(255,255,255,0.9)", maxWidth: 560, margin: "0 auto 36px" }}>
              Parlez directement avec François. 30 minutes pour voir si on peut vous générer 3 à 5 leads qualifiés par mois — sans cold pitch.
            </p>

            <button
              onClick={openModal}
              className="cta-final-btn"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "18px 32px", background: "#fff", color: "var(--primary-deep)", borderRadius: 10, fontWeight: 700, fontSize: 16, border: "1px solid #fff", transition: "all .25s", position: "relative", overflow: "hidden", cursor: "pointer", fontFamily: "inherit" }}
            >
              Planifier un appel découverte
              <span className="arrow" style={{ transition: "transform .3s" }}>→</span>
            </button>

            {/* Checkmarks */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, flexWrap: "wrap", marginTop: 20 }}>
              {CHECKS.map((c, i) => (
                <span key={i} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: "#5EFFC6", fontWeight: 700 }}>✓</span> {c}
                </span>
              ))}
            </div>

            {/* Rareté */}
            <p style={{ marginTop: 16, fontSize: 13, color: "#5EFFC6", fontWeight: 600 }}>
              ⚡ 2 mandats disponibles en juin. Vérifiez votre créneau.
            </p>

            {/* RGPD */}
            <p style={{ marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
              Aucun spam. Données jamais partagées.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        .cta-final-btn:hover { background: var(--ink) !important; color: #fff !important; border-color: var(--ink) !important; transform: translateY(-2px); box-shadow: 0 12px 32px rgba(19,19,24,0.3); }
        .cta-final-btn:hover .arrow { transform: translateX(4px); }
        @media (max-width: 700px) { .cta-card { padding: 60px 28px !important; border-radius: 20px !important; } }
      `}</style>
    </section>
  );
}
