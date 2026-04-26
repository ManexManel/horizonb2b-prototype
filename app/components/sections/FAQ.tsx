"use client";

import { useState } from "react";
import { useInView } from "../../hooks/useInView";

const ITEMS = [
  {
    q: "Est-ce que ça marche si je ne suis pas actif sur LinkedIn ?",
    a: "Oui. La majorité de nos clients partaient de zéro. On reconstruit tout — profil, contenu, réseau.",
  },
  {
    q: "Combien de temps avant de voir des résultats ?",
    a: "30 à 60 jours pour les premiers leads. Accélération à partir du 3e mois.",
  },
  {
    q: "Vous écrivez le contenu à ma place ?",
    a: "Oui, dans votre voix. Moins d'une heure par semaine de votre temps.",
  },
  {
    q: "Quel est l'investissement ?",
    a: "Chaque mandat est personnalisé. Planifiez un appel découverte pour le savoir — c'est gratuit et sans engagement.",
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      borderRadius: 14,
      border: `1px solid ${open ? "var(--primary)" : "var(--line)"}`,
      overflow: "hidden",
      transition: "border-color .25s",
      background: "var(--white)",
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 24px",
          textAlign: "left",
          background: open ? "var(--primary-soft)" : "transparent",
          transition: "background .25s",
          cursor: "pointer",
          border: "none",
          fontFamily: "inherit",
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 600, color: "var(--ink)", paddingRight: 16, letterSpacing: "-0.01em" }}>{q}</span>
        <span style={{
          width: 26, height: 26, borderRadius: "50%",
          border: "1px solid var(--line)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, color: "var(--primary-deep)",
          background: open ? "var(--primary)" : "transparent",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform .3s ease, background .25s",
        }} aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke={open ? "#fff" : "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>

      <div style={{ maxHeight: open ? "200px" : "0", overflow: "hidden", transition: "max-height .35s cubic-bezier(.2,.8,.2,1)" }}>
        <p style={{ padding: "16px 24px 22px", fontSize: 15, lineHeight: 1.65, color: "var(--ink-3)", borderTop: "1px solid var(--line)" }}>
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="faq" style={{ padding: "100px 0", background: "var(--bg-warm)" }}>
      <div ref={ref as React.RefObject<HTMLDivElement>} style={{ maxWidth: 720, margin: "0 auto", padding: "0 28px" }}>

        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>
            Questions fréquentes
          </p>
          <h2 style={{
            fontSize: "clamp(30px, 4vw, 48px)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            color: "var(--ink)",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .6s ease, transform .6s ease",
          }}>
            Vos questions,{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>nos réponses.</em>
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ITEMS.map((item, i) => (
            <div
              key={item.q}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transition: `opacity .5s ease ${i * 0.08 + 0.15}s, transform .5s ease ${i * 0.08 + 0.15}s`,
              }}
            >
              <AccordionItem q={item.q} a={item.a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
