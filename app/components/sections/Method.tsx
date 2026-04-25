"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "../../hooks/useInView";

const STEPS = [
  { num: "01", title: "On refond votre profil LinkedIn", desc: "On vous positionne comme l'expert incontournable de votre niche — profil, bannière, contenu d'accueil." },
  { num: "02", title: "On crée du contenu dans votre voix", desc: "Des publications qui déclenchent des conversations, construisent la confiance, et font parler de vous. Moins d'une heure par semaine de votre temps." },
  { num: "03", title: "On fait grandir votre réseau — pour vous", desc: "On tend la main aux bonnes personnes, à votre place. Des vraies conversations humaines qui mènent à du business." },
];

export default function Method() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { ref, inView } = useInView(0.15);

  useEffect(() => {
    intervalRef.current = setInterval(() => setActive(a => (a + 1) % STEPS.length), 3500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const handleHover = (i: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setActive(i);
  };

  return (
    <section
      id="services"
      style={{ padding: "80px 0 120px", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(32px)", transition: "opacity .7s ease, transform .7s ease" }}
    >
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 80, alignItems: "start" }} className="method-grid">
          {/* Left: headline */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: 20 }}>
              <span style={{ width: 24, height: 1, background: "var(--primary-deep)", display: "inline-block" }} />
              Notre méthode
            </div>
            <h2 style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1, textWrap: "balance" } as React.CSSProperties}>
              On vous rend{" "}
              <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>incontournable</em>{" "}
              sur LinkedIn.
            </h2>
            <p style={{ fontSize: 20, lineHeight: 1.55, color: "var(--ink-3)", marginTop: 24, maxWidth: 560 }}>
              Trois étapes, une même obsession : que vous deveniez <strong>connu, crédible et top-of-mind</strong> — pour que les opportunités viennent à vous.
            </p>
          </div>

          {/* Right: accordion steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {STEPS.map((step, i) => (
              <div
                key={i}
                id={i === 0 ? "process" : undefined}
                onMouseEnter={() => handleHover(i)}
                style={{
                  padding: "28px 32px", borderRadius: 16,
                  border: `1px solid ${active === i ? "var(--primary)" : "var(--line)"}`,
                  background: active === i ? "var(--primary)" : "var(--white)",
                  color: active === i ? "#fff" : "var(--ink)",
                  display: "flex", gap: 20,
                  transition: "all .3s", cursor: "pointer",
                  transform: active === i ? "translateX(6px)" : "translateX(0)",
                }}
              >
                <span style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: 40, fontStyle: "italic", lineHeight: 1, color: active === i ? "#fff" : "var(--primary-deep)", transition: "color .3s", flexShrink: 0 }}>{step.num}</span>
                <div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 6 }}>{step.title}</h3>
                  <p style={{ fontSize: 14, color: active === i ? "rgba(255,255,255,0.85)" : "var(--ink-3)", lineHeight: 1.45 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 920px) { .method-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}
