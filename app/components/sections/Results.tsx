"use client";

import Image from "next/image";
import { useInView } from "../../hooks/useInView";

const TESTIMONIALS = [
  {
    quote: "Le service de François a été fantastique. J'ai eu des tonnes de nouveaux leads et converti bien plus que je ne l'aurais cru. Le service s'est largement rentabilisé.",
    name: "Sam Horodezky",
    role: "Strathearn Design",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d478a9c15d3fd6dcee5f66_Sam-Horodezky_400.jpg",
  },
  {
    quote: "On travaille avec Horizon depuis 3 ans. Des centaines de leads générés, des dizaines de nouveaux clients. C'est devenu notre canal d'acquisition principal.",
    name: "Simon-Benjamin Larivière",
    role: "Comptabilité · Client depuis 3 ans",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d4763a977df99baf237968_1556554641662.jpg",
  },
  {
    quote: "François et l'équipe Horizon B2B ont fait passer notre business au niveau supérieur. Chaque semaine, on démarre des discussions avec de nouveaux prospects.",
    name: "Simon Dagenais",
    role: "Fondateur · iuvo AI",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d472316151b481be6f97f2_1621606161917.jpg",
  },
  {
    quote: "Excellent service pour maximiser les bénéfices de LinkedIn pour les entreprises B2B. Je recommande vivement François et son équipe.",
    name: "Laurent Elkaim",
    role: "Marketing géolocalisation",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d476ab6f585368660438a8_1573491797309.jpg",
  },
];

export default function Results() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="reviews" style={{ padding: "100px 0", background: "var(--bg)" }}>
      <div ref={ref as React.RefObject<HTMLDivElement>} style={{ maxWidth: 1000, margin: "0 auto", padding: "0 28px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
            Ce que disent nos clients
          </p>
          <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05, color: "var(--ink)", marginBottom: 16 }}>
            +60 fondateurs nous font confiance.{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>Voici pourquoi.</em>
          </h2>
          <div style={{ display: "inline-flex", gap: 6, alignItems: "center", color: "#F59E0B", fontSize: 18 }}>
            ★★★★★
            <span style={{ fontSize: 13, color: "var(--ink-3)", marginLeft: 4, fontWeight: 500 }}>+60 avis 5 étoiles</span>
          </div>
        </div>

        {/* 2-col grid */}
        <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <article
              key={i}
              style={{
                background: "var(--white)",
                borderRadius: 16,
                padding: "32px",
                border: "1px solid var(--line)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity .5s ease ${i * 0.1 + 0.1}s, transform .5s ease ${i * 0.1 + 0.1}s`,
              }}
            >
              <div style={{ color: "#F59E0B", fontSize: 13, letterSpacing: 3 }}>★★★★★</div>
              <blockquote style={{ fontSize: 15, lineHeight: 1.65, color: "var(--ink-2)", margin: 0, flex: 1 }}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: 0 }}>
                  <Image src={t.avatar} alt={t.name} fill style={{ objectFit: "cover" }} sizes="44px" loading="lazy" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 680px) { .testi-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
