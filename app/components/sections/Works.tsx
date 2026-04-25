"use client";

const CLIENTS = [
  { logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67debce4c963e2fea87f0d30_normand_logo.png", name: "Normand Toupin, CPA Inc.", desc: "Comptabilité & Services-conseils" },
  { logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67debcdb2eff45c1fa8d4f50_tech-comptabilite-logo-eng-sans-slogan_mauve.png", name: "Simon-Benjamin Larivière", desc: "Comptabilité & Services financiers" },
  { logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67debb8545ae714bffb7a2a0_rd-action-logo-horizontal-mauve.png", name: "Michel Rheault", desc: "Crédits d'impôt & Financement techno" },
  { logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67debccede916c689f2ee30a_quebgpt_mauve.png", name: "Charles Demontigny", desc: "Solutions IA & Acquisition client" },
];

export default function Works() {
  return (
    <section style={{ padding: "40px 0 120px" }} id="works">
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        <div style={{ maxWidth: 900, marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: 20 }}>
            <span style={{ width: 24, height: 1, background: "var(--primary-deep)", display: "inline-block" }} />
            Ils nous font confiance
          </div>
          <h2 style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1, textWrap: "balance" } as React.CSSProperties}>
            Des dirigeants qui sont devenus{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>la référence</em>{" "}
            de leur niche.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="works-grid">
          {CLIENTS.map((c, i) => (
            <div key={i} className="work-card" style={{ background: "var(--white)", borderRadius: 14, overflow: "hidden", border: "1px solid var(--line)", transition: "all .3s", display: "flex", flexDirection: "column" }}>
              <div style={{ aspectRatio: "16/10", background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center", padding: 30 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt={c.name} style={{ maxHeight: "100%", maxWidth: "80%", width: "auto", objectFit: "contain" }} loading="lazy" />
              </div>
              <div style={{ padding: "20px 22px 24px" }}>
                <h4 style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.3, marginBottom: 6 }}>{c.name}</h4>
                <p style={{ fontSize: 13, color: "var(--ink-3)", lineHeight: 1.4 }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .work-card:hover { transform: translateY(-4px); border-color: var(--primary) !important; box-shadow: 0 20px 40px -16px rgba(99,56,222,0.2); }
        @media (max-width: 920px) { .works-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 540px) { .works-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
