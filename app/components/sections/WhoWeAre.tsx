"use client";

export default function WhoWeAre() {
  return (
    <section style={{ padding: "0 0 40px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        <div style={{ background: "var(--ink)", color: "var(--bg)", borderRadius: 28, padding: "80px 60px", position: "relative", overflow: "hidden" }} className="who-card">
          <div style={{ position: "absolute", top: -200, right: -200, width: 500, height: 500, background: "radial-gradient(circle, rgba(99,56,222,0.25), transparent 70%)", pointerEvents: "none" }} aria-hidden="true" />
          <div style={{ position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }} className="who-inner">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "#B794FF", textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: 20 }}>
                <span style={{ width: 24, height: 1, background: "#B794FF", display: "inline-block" }} />
                Qui on est
              </div>
              <h2 style={{ color: "var(--bg)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1 }}>
                Des créateurs de{" "}
                <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "#B794FF" }}>connexions</em>.
              </h2>
            </div>
            <div>
              {[
                <>Chez Horizon B2B, on croit que la meilleure stratégie de vente commence par <strong style={{ color: "var(--bg)", background: "rgba(99,56,222,0.35)", padding: "0 4px", borderRadius: 2, fontWeight: 700 }}>vous rendre connu pour ce que vous faites de mieux</strong>.</>,
                <>Parce que quand les gens connaissent votre nom, font confiance à votre voix, et respectent votre expertise — le business arrive naturellement.</>,
                <>On construit <strong style={{ color: "var(--bg)", background: "rgba(99,56,222,0.35)", padding: "0 4px", borderRadius: 2, fontWeight: 700 }}>des relations qui ouvrent des portes</strong>. Avec une stratégie solide, du contenu audacieux, un peu d'IA — sans jamais perdre la touche humaine.</>,
              ].map((text, i) => (
                <p key={i} style={{ fontSize: 19, lineHeight: 1.6, color: "rgba(240,240,232,0.85)", marginTop: i > 0 ? 18 : 0 }}>{text}</p>
              ))}
              <span style={{ display: "block", marginTop: 28, fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: 48, fontStyle: "italic", color: "#fff", letterSpacing: "-0.02em" }}>
                Votre plus gros avantage, c'est{" "}
                <em style={{ fontStyle: "italic" }}>vous</em>.
              </span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .who-card { padding: 50px 30px !important; border-radius: 20px !important; } .who-inner { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}
