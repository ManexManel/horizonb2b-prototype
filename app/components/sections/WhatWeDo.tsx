"use client";

export default function WhatWeDo() {
  return (
    <section style={{ padding: "120px 0 0" }} id="services">
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        {/* Eyebrow + H2 */}
        <div style={{ maxWidth: 900, marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: 20 }}>
            <span style={{ width: 24, height: 1, background: "var(--primary-deep)", display: "inline-block" }} />
            Ce qu'on fait
          </div>
          <h2 style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1, textWrap: "balance" } as React.CSSProperties}>
            On vous rend{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>connu</em>
            , crédible et{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>recherché</em>
            {" "}— sur la plateforme où sont vos prochains clients.
          </h2>
        </div>

        {/* Editorial 2-col */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "end", marginBottom: 80 }} className="whatwedo-grid">
          <div>
            {[
              <>On <strong style={{ background: "var(--primary)", color: "#fff", padding: "0 6px", fontWeight: 700 }}>raconte votre histoire</strong>. On positionne votre expertise.</>,
              <>On fait <strong style={{ background: "var(--primary)", color: "#fff", padding: "0 6px", fontWeight: 700 }}>grandir votre réseau</strong> en vous connectant aux bonnes personnes.</>,
              <>Les conversations s'installent naturellement, et le business suit.</>,
            ].map((text, i) => (
              <p key={i} style={{ fontSize: 22, lineHeight: 1.5, color: "var(--ink-2)", fontWeight: 500, letterSpacing: "-0.01em", marginTop: i > 0 ? 18 : 0 }}>{text}</p>
            ))}
          </div>
          <div style={{ paddingBottom: 10 }}>
            <div style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: "clamp(80px, 10vw, 140px)", lineHeight: 0.95, fontStyle: "italic", color: "var(--primary-deep)", letterSpacing: "-0.03em" }}>
              Les meilleurs leads<br />viennent des relations.
            </div>
            <div style={{ fontSize: 14, color: "var(--ink-3)", marginTop: 16, maxWidth: 280 }}>— Pas du cold pitch. Jamais.</div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .whatwedo-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}
