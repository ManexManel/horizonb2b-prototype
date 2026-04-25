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
    quote: "François et l'équipe Horizon B2B ont fait passer notre business au niveau supérieur. Chaque semaine, on démarre des discussions avec de nouveaux prospects. Nos clients nous complimentent sur l'authenticité de notre approche.",
    name: "Simon Dagenais",
    role: "Fondateur · iuvo AI",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d472316151b481be6f97f2_1621606161917.jpg",
  },
  {
    quote: "Excellent service pour maximiser les bénéfices de la plateforme LinkedIn pour les entreprises qui visent une clientèle B2B. Je recommande vivement François et son équipe.",
    name: "Laurent Elkaim",
    role: "Marketing géolocalisation",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d476ab6f585368660438a8_1573491797309.jpg",
  },
  {
    quote: "Très stimulant intellectuellement dans son approche structurée. François nous a aidés à construire une présence LinkedIn qui génère de vraies conversations d'affaires.",
    name: "Ahmed M. Rehman",
    role: "Stratégie marketing",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d47700e9cbcd03c654cb45_1694472524700.jpg",
  },
  {
    quote: "On travaille avec Horizon depuis 3 ans. Des centaines de leads générés, des dizaines de nouveaux clients. C'est devenu notre canal d'acquisition principal.",
    name: "Simon-Benjamin Larivière",
    role: "Comptabilité",
    avatar: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d4763a977df99baf237968_1556554641662.jpg",
    featured: true,
  },
];

export default function Results() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="reviews"
      style={{
        padding: "40px 0 120px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: "opacity .7s ease, transform .7s ease",
      }}
    >
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 20px", background: "var(--ink)", color: "var(--bg)", borderRadius: 100, fontSize: 14, fontWeight: 500 }}>
            <span style={{ color: "#FFC943", letterSpacing: 2 }}>★★★★★</span>
            +60 avis 5 étoiles sur LinkedIn et Google
          </div>
        </div>

        {/* Featured quote */}
        <div style={{ background: "var(--primary)", borderRadius: 20, padding: "40px 48px", marginBottom: 32, display: "flex", gap: 40, alignItems: "center", color: "#fff" }} className="featured-quote">
          <div style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: "clamp(80px, 10vw, 120px)", lineHeight: 0.7, color: "rgba(255,255,255,0.25)", flexShrink: 0, alignSelf: "flex-start", marginTop: 16 }} aria-hidden="true">"</div>
          <div>
            <p style={{ fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.45, fontWeight: 500, letterSpacing: "-0.01em" }}>
              Des centaines de leads générés, des dizaines de nouveaux clients en 3 ans. C&apos;est devenu notre canal d&apos;acquisition principal.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", background: "rgba(255,255,255,0.2)", position: "relative", flexShrink: 0 }}>
                <Image
                  src="https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/66d4763a977df99baf237968_1556554641662.jpg"
                  alt="Simon-Benjamin Larivière"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="44px"
                />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Simon-Benjamin Larivière</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Comptabilité · Client depuis 3 ans</div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="testi-grid">
          {TESTIMONIALS.filter(t => !t.featured).map((t, i) => (
            <article
              key={i}
              className="testi-card"
              style={{
                background: "var(--white)",
                padding: "32px 30px",
                borderRadius: 16,
                border: "1px solid var(--line)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
                transition: "all .3s",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(24px)",
                transitionDelay: `${i * 0.1 + 0.2}s`,
              }}
            >
              <div style={{ color: "#FFC943", fontSize: 14, letterSpacing: 2 }}>★★★★★</div>
              <blockquote style={{ fontSize: 15.5, lineHeight: 1.55, color: "var(--ink-2)", letterSpacing: "-0.005em" }}>
                <span style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: 56, lineHeight: 0, color: "var(--primary)", verticalAlign: "-0.3em", marginRight: 4, display: "inline" }} aria-hidden="true">&ldquo;</span>
                {t.quote}
              </blockquote>
              <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: "auto", paddingTop: 8, borderTop: "1px solid var(--line)" }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", background: "var(--primary-soft)", flexShrink: 0, position: "relative" }}>
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="48px"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.005em" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .testi-card:hover { transform: translateY(-3px) !important; border-color: var(--primary) !important; box-shadow: 0 20px 40px -20px rgba(99,56,222,0.15); }
        @media (max-width: 920px) { .testi-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 700px) { .featured-quote { flex-direction: column !important; gap: 16px !important; padding: 32px 28px !important; } }
      `}</style>
    </section>
  );
}
