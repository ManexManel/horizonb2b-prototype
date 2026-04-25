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

function AccordionItem({ q, a, delay }: { q: string; a: string; delay: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderRadius: 16,
        border: `1px solid ${open ? "var(--primary)" : "rgba(240,240,232,0.12)"}`,
        borderLeft: `4px solid ${open ? "var(--primary)" : "transparent"}`,
        overflow: "hidden",
        transition: "border-color .25s",
        animationDelay: `${delay}s`,
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 28px",
          textAlign: "left",
          background: open ? "rgba(99,56,222,0.12)" : "transparent",
          transition: "background .25s",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 17, fontWeight: 600, color: "#fff", paddingRight: 16, letterSpacing: "-0.01em" }}>{q}</span>
        <span style={{
          width: 28, height: 28, borderRadius: "50%",
          border: "1px solid rgba(240,240,232,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, color: "var(--primary-soft)",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform .3s ease",
        }} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>

      <div style={{
        maxHeight: open ? "200px" : "0",
        overflow: "hidden",
        transition: "max-height .35s cubic-bezier(.2,.8,.2,1)",
      }}>
        <p style={{ padding: "0 28px 24px", fontSize: 15, lineHeight: 1.6, color: "rgba(240,240,232,0.7)", borderTop: "1px solid rgba(240,240,232,0.08)", paddingTop: 16 }}>
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="faq"
      style={{ padding: "80px 0 120px", background: "var(--ink)" }}
    >
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        style={{ maxWidth: 760, margin: "0 auto", padding: "0 28px" }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "var(--primary-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
            <span style={{ width: 24, height: 1, background: "var(--primary-soft)", display: "inline-block" }} />
            Questions fréquentes
          </div>
          <h2 style={{
            fontSize: "clamp(32px, 4vw, 52px)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            color: "#fff",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .6s ease, transform .6s ease",
          }}>
            Vos questions,{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-soft)" }}>nos réponses.</em>
          </h2>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {ITEMS.map((item, i) => (
            <div
              key={item.q}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transition: `opacity .5s ease ${i * 0.1 + 0.15}s, transform .5s ease ${i * 0.1 + 0.15}s`,
              }}
            >
              <AccordionItem q={item.q} a={item.a} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
