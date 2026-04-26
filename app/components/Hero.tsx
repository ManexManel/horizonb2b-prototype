"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useModal } from "../contexts/ModalContext";

const WORDS = [
  { text: "Vos concurrents",      delay: "0.05s", serif: false },
  { text: "attirent des clients", delay: "0.1s",  serif: false },
  { text: "sur LinkedIn.",        delay: "0.15s", serif: false },
  { text: "Devenez",              delay: "0.18s", serif: true  },
  { text: "la référence",         delay: "0.22s", serif: true  },
  { text: "qu'on appelle.",       delay: "0.26s", serif: true  },
];

const PILL_MESSAGES = [
  "Vos prochains clients sont sur LinkedIn.",
  "Ils cherchent un expert comme vous.",
  "Ils ne vous connaissent pas encore.",
];

export default function Hero() {
  const { openModal } = useModal();
  const [pillIndex, setPillIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPillIndex(i => (i + 1) % PILL_MESSAGES.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ paddingTop: 100, paddingBottom: 0, position: "relative", background: "var(--primary)", color: "#fff", overflow: "hidden" }}>
      {/* Glows */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(700px 500px at 80% 50%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(400px 400px at 5% 80%, rgba(79,17,255,0.45), transparent 60%)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px", position: "relative", zIndex: 2 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center", minHeight: 560 }}>

          {/* LEFT — copy */}
          <div style={{ paddingBottom: 80 }}>
            {/* Pill */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "7px 14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 100, fontSize: 13, fontWeight: 500, marginBottom: 36, backdropFilter: "blur(8px)", overflow: "hidden" }}>
              <span style={{ width: 7, height: 7, background: "#5EFFC6", borderRadius: "50%", animation: "pulse 2s infinite", flexShrink: 0 }} aria-hidden="true" />
              <span style={{ position: "relative", display: "inline-block", minWidth: 240, height: "1.3em" }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={pillIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                    style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap" }}
                  >
                    {PILL_MESSAGES[pillIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            {/* H1 */}
            <h1 style={{ fontSize: "clamp(40px, 5.5vw, 80px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 0.93, textTransform: "uppercase", marginBottom: 36, textWrap: "balance" } as React.CSSProperties}>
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
                    fontSize: w.serif ? "0.88em" : "1em",
                    letterSpacing: w.serif ? "-0.02em" : "-0.04em",
                  }}>
                    {w.text}
                  </span>
                </span>
              ))}
            </h1>

            {/* Chips */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32, opacity: 0, animation: "fadeUp .6s ease .3s forwards" }}>
              {["Service clé-en-main", "Profil · Contenu · Réseau", "< 1h / semaine"].map((chip, i) => (
                <span key={i} style={{ padding: "5px 13px", background: "rgba(255,255,255,0.11)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 100, fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.88)" }}>
                  {chip}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div style={{ opacity: 0, animation: "fadeUp .7s ease .35s forwards" }}>
              <button onClick={openModal} className="hero-cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "17px 26px", background: "var(--ink)", color: "var(--bg)", borderRadius: 10, fontWeight: 700, fontSize: 16, border: "1px solid var(--ink-2)", transition: "all .25s", cursor: "pointer", fontFamily: "inherit" }}>
                Planifier un appel découverte
                <span className="arrow" style={{ transition: "transform .3s" }}>→</span>
              </button>
            </div>

            {/* Reassurance */}
            <div style={{ marginTop: 16, opacity: 0, animation: "fadeUp .7s ease .42s forwards" }}>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>
                30 min · Gratuit · Sans engagement
              </p>
              <p style={{ fontSize: 12, color: "#5EFFC6", fontWeight: 600, marginTop: 5, display: "inline-flex", alignItems: "center", gap: 5 }}>
                <span aria-hidden="true">⚡</span>
                2 mandats disponibles en juin. Vérifiez votre créneau.
              </p>
            </div>
          </div>

          {/* RIGHT — photo */}
          <div className="hero-img-wrap" style={{ position: "relative", alignSelf: "stretch", minHeight: 520 }}>
            {/* Decorative ring */}
            <div style={{ position: "absolute", top: 32, right: -16, width: "90%", height: "90%", borderRadius: 24, border: "1px solid rgba(255,255,255,0.12)", zIndex: 0 }} aria-hidden="true" />
            <div style={{ position: "relative", zIndex: 1, height: "100%", borderRadius: "20px 20px 0 0", overflow: "hidden", marginTop: 32 }}>
              <Image
                src="https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4c95382fa3c9355d4798_IMG_8956-min.jpg"
                alt="François Bernier, fondateur d'Horizon B2B"
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
                sizes="(max-width: 860px) 100vw, 50vw"
                priority
              />
              {/* Name badge */}
              <div style={{ position: "absolute", bottom: 24, left: 24, display: "flex", alignItems: "center", gap: 12, background: "rgba(19,19,24,0.75)", backdropFilter: "blur(12px)", borderRadius: 12, padding: "12px 16px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: 0, border: "2px solid rgba(255,255,255,0.3)" }}>
                  <Image
                    src="https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/67bb4b83616ced24c20ec9fa_IMG_8490-Enhanced-NR-min.jpg"
                    alt=""
                    fill
                    style={{ objectFit: "cover", objectPosition: "top" }}
                    sizes="36px"
                  />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>François Bernier</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Fondateur · 7+ ans · MSc HEC Montréal</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .hero-cta-btn {
          background: linear-gradient(90deg, var(--ink) 0%, #2a2a25 50%, var(--ink) 100%) !important;
          background-size: 200% auto !important;
        }
        .hero-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(19,19,24,0.35); animation: shimmer 1.5s linear infinite; }
        .hero-cta-btn:hover .arrow { transform: translateX(4px); }
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-img-wrap { min-height: 340px !important; }
        }
      `}</style>
    </section>
  );
}
