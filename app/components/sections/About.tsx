"use client";

import Image from "next/image";
import { useInView } from "../../hooks/useInView";

export default function About() {
  const { ref, inView } = useInView(0.15);

  return (
    <section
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
        <div className="founder-card" style={{ background: "var(--white)", borderRadius: 28, padding: "60px", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 60, alignItems: "center", border: "1px solid var(--line)" }}>
          {/* Photo */}
          <div style={{ aspectRatio: "4/5", borderRadius: 20, overflow: "hidden", background: "var(--primary-soft)", position: "relative" }}>
            <Image
              src="https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4b83616ced24c20ec9fa_IMG_8490-Enhanced-NR-min.jpg"
              alt="François Bernier, fondateur d'Horizon B2B"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 900px) 100vw, 500px"
              priority
            />
          </div>

          {/* Content */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: 20 }}>
              <span style={{ width: 24, height: 1, background: "var(--primary-deep)", display: "inline-block" }} />
              Le fondateur
            </div>

            <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 24 }}>
              François Bernier.{" "}
              <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>Coach LinkedIn</em>{" "}
              pour dirigeants B2B.
            </h2>

            <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--ink-3)", marginBottom: 18 }}>
              Depuis 7+ ans, j&apos;aide des fondateurs et dirigeants à transformer leur profil LinkedIn en une machine à relations. Pas de cold pitch. Pas de tactiques qui brûlent les réseaux. Juste des stratégies humaines et authentiques.
            </p>

            {/* Differentiator — the key story */}
            <div style={{ background: "var(--primary-soft)", borderLeft: "4px solid var(--primary)", borderRadius: "0 12px 12px 0", padding: "20px 24px", marginBottom: 24 }}>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-2)", fontWeight: 500 }}>
                Atteint d&apos;amyotrophie spinale, François dirige son agence avec{" "}
                <strong style={{ color: "var(--primary-deep)" }}>4 doigts</strong>.
                Si lui a construit un réseau de milliers de décideurs B2B dans ces conditions — imaginez ce qu&apos;on peut faire pour vous.
              </p>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-3)", marginBottom: 24 }}>
              Si votre prochain client est sur LinkedIn mais qu&apos;il ne vous connaît pas encore, parlons-nous.
            </p>

            <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid var(--line)", display: "flex", gap: 16, alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontStyle: "italic", fontSize: 28, color: "var(--ink)" }}>François Bernier</div>
                <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 2 }}>Fondateur · Horizon B2B</div>
              </div>
              <a
                href="https://www.linkedin.com/in/francoisberniercoach/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: "auto", padding: "10px 16px", background: "var(--primary)", color: "#fff", borderRadius: 8, fontSize: 13, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8, transition: "all .2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--primary-deep)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--primary)")}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8 10.5H6V18h2v-7.5zM7 7.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM18 18v-4.1c0-1.76-.37-3.15-2.53-3.15-1.04 0-1.74.57-2.03 1.12h-.03V10.5H11V18h2v-3.7c0-.97.18-1.92 1.39-1.92 1.19 0 1.21 1.12 1.21 1.98V18h2.4z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .founder-card { grid-template-columns: 1fr !important; gap: 40px !important; padding: 40px 28px !important; border-radius: 20px !important; } }
      `}</style>
    </section>
  );
}
