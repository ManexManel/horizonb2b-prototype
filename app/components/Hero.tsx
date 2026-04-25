"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useModal } from "../contexts/ModalContext";

const PORTRAITS = [
  { src: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4b83616ced24c20ec9fa_IMG_8490-Enhanced-NR-min.jpg", alt: "François Bernier — portrait 1", delay: "0.3s" },
  { src: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4c95382fa3c9355d4798_IMG_8956-min.jpg", alt: "François Bernier — portrait 2", delay: "0.4s" },
  { src: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4c9389a988997fcf1cc8_IMG_8564-Enhanced-NR-min.jpg", alt: "François Bernier — portrait 3", delay: "0.5s" },
  { src: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4c93c62011c3b5083168_IMG_9277-Enhanced-NR-min.jpg", alt: "François Bernier — portrait 4", delay: "0.6s" },
];

const WORDS = [
  { text: "Vos concurrents",       delay: "0.05s", serif: false },
  { text: "attirent des clients",  delay: "0.1s",  serif: false },
  { text: "sur LinkedIn.",         delay: "0.15s", serif: false },
  { text: "Devenez",               delay: "0.18s", serif: true  },
  { text: "la référence",          delay: "0.22s", serif: true  },
  { text: "qu'on appelle.",        delay: "0.26s", serif: true  },
];

// Cycling pain-point messages in the tagline pill
const PILL_MESSAGES = [
  "Vos prochains clients sont sur LinkedIn.",
  "Ils cherchent un expert comme vous.",
  "Ils ne vous connaissent pas encore.",
];

export default function Hero() {
  const { openModal } = useModal();
  const [pillIndex, setPillIndex] = useState(0);

  // Cycle through messages every 3 s
  useEffect(() => {
    const id = setInterval(() => {
      setPillIndex(i => (i + 1) % PILL_MESSAGES.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ padding: "160px 0 100px", position: "relative", background: "var(--primary)", color: "#fff", overflow: "hidden" }}>
      {/* Radial glows */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(600px 400px at 85% 20%, rgba(255,255,255,0.08), transparent 70%), radial-gradient(500px 400px at 10% 90%, rgba(79,17,255,0.4), transparent 60%)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px", position: "relative", zIndex: 2 }}>

        {/* Tagline pill — cycling pain points */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 16px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 100, fontSize: 14, fontWeight: 500, marginBottom: 40, backdropFilter: "blur(8px)", overflow: "hidden" }}>
          <span style={{ width: 8, height: 8, background: "#5EFFC6", borderRadius: "50%", boxShadow: "0 0 0 0 #5EFFC6", animation: "pulse 2s infinite", flexShrink: 0 }} aria-hidden="true" />
          <span style={{ position: "relative", display: "inline-block", minWidth: 260, height: "1.4em" }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={pillIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap" }}
              >
                {PILL_MESSAGES[pillIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        {/* H1 */}
        <h1 style={{ fontSize: "clamp(52px, 8vw, 128px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 0.92, textTransform: "uppercase", marginBottom: 48, textWrap: "balance" } as React.CSSProperties}>
          {WORDS.map((w, i) => (
            <span key={i} style={{ display: "block", overflow: "hidden" }}>
              <span style={{
                display: "inline-block",
                transform: "translateY(110%)",
                opacity: 0,
                animation: `wordUp .55s cubic-bezier(.2,.8,.2,1) ${w.delay} forwards`,
                fontFamily: w.serif ? "var(--font-serif), 'Instrument Serif', serif" : "inherit",
                fontWeight: w.serif ? 400 : 900,
                fontStyle: w.serif ? "italic" : "normal",
                textTransform: w.serif ? "none" : "uppercase",
                fontSize: w.serif ? "0.85em" : "1em",
                letterSpacing: w.serif ? "-0.02em" : "-0.04em",
              }}>
                {w.text}
              </span>
            </span>
          ))}
        </h1>

        {/* Service category chips */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28, opacity: 0, animation: "fadeUp .6s ease .3s forwards" }}>
          {["Service clé-en-main", "Profil · Contenu · Réseau", "< 1h / semaine de votre temps"].map((chip, i) => (
            <span key={i} style={{ padding: "5px 14px", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 100, fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.9)", backdropFilter: "blur(6px)" }}>
              {chip}
            </span>
          ))}
        </div>

        {/* Subtitle — pain-first */}
        <p style={{ fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.5, maxWidth: 640, marginBottom: 40, color: "rgba(255,255,255,0.92)", fontWeight: 400, opacity: 0, animation: "fadeUp .7s ease .35s forwards" }}>
          Vous postez dans le vide. Vos concurrents gagnent en visibilité. On aide les <strong style={{ fontWeight: 700 }}>fondateurs et dirigeants B2B</strong> à inverser ça — 3 à 5 leads qualifiés par mois, sans cold pitch.
        </p>

        {/* François identity near CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24, opacity: 0, animation: "fadeUp .7s ease .38s forwards" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(255,255,255,0.3)", flexShrink: 0, position: "relative" }}>
            <Image
              src="https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4b83616ced24c20ec9fa_IMG_8490-Enhanced-NR-min.jpg"
              alt="François Bernier, fondateur d'Horizon B2B"
              fill
              style={{ objectFit: "cover", objectPosition: "top" }}
              sizes="48px"
            />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>François Bernier</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)" }}>Fondateur · Coach LinkedIn · 7+ ans · MSc HEC Montréal</div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", opacity: 0, animation: "fadeUp .7s ease .4s forwards" }}>
          <button onClick={openModal} className="hero-cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "18px 28px", background: "var(--ink)", color: "var(--bg)", borderRadius: 10, fontWeight: 700, fontSize: 16, border: "1px solid var(--ink-2)", transition: "all .25s", position: "relative", overflow: "hidden", cursor: "pointer", fontFamily: "inherit" }}>
            Planifier un appel découverte
            <span style={{ transition: "transform .3s" }} className="arrow">→</span>
          </button>
        </div>

        {/* Reassurance + rareté */}
        <div style={{ marginTop: 16, opacity: 0, animation: "fadeUp .7s ease .45s forwards" }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
            30 min · Gratuit · On vous dit franchement si on peut vous aider.
          </p>
          <p style={{ fontSize: 13, color: "#5EFFC6", fontWeight: 600, marginTop: 6, display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span aria-hidden="true">⚡</span>
            2 mandats disponibles en juin. Vérifiez votre créneau.
          </p>
        </div>

        {/* Portraits grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 80, position: "relative", zIndex: 2 }} className="hero-portraits">
          {PORTRAITS.map((p, i) => (
            <div key={i} style={{ aspectRatio: "4/3", borderRadius: 12, overflow: "hidden", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", opacity: 0, transform: "translateY(30px)", animation: `fadeUp .8s cubic-bezier(.2,.8,.2,1) ${p.delay} forwards`, position: "relative" }}>
              <Image
                src={p.src}
                alt={p.alt}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 780px) 50vw, 25vw"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-cta-btn {
          background: linear-gradient(90deg, var(--ink) 0%, #2a2a25 50%, var(--ink) 100%) !important;
          background-size: 200% auto !important;
        }
        .hero-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(19,19,24,0.35);
          animation: shimmer 1.5s linear infinite;
        }
        .hero-cta-btn:hover .arrow { transform: translateX(4px); }
        @media (max-width: 780px) { .hero-portraits { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
