"use client";

import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let current = 0;
    const steps = Math.ceil(duration / 16);
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

export default function ProofBar() {
  const { ref, inView } = useInView(0.3);
  const years = useCountUp(7, 1200, inView);
  const reviews = useCountUp(60, 1800, inView);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ padding: "40px 0", background: "var(--ink)", color: "var(--bg)", overflow: "hidden" }}
    >
      <div
        style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", textAlign: "center" }}
        className="proofbar-grid"
      >
        {/* Stat 1 — years */}
        <div
          style={{
            padding: "16px 24px",
            borderRight: "1px solid rgba(240,240,232,0.1)",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity .6s ease 0s, transform .6s ease 0s",
          }}
          className="proofbar-divider"
        >
          <div style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1, color: "#fff", letterSpacing: "-0.02em" }}>
            +{years}
          </div>
          <div style={{ fontSize: 14, color: "rgba(240,240,232,0.55)", marginTop: 10, fontWeight: 500, letterSpacing: "0.02em" }}>
            ans d&apos;expertise LinkedIn B2B
          </div>
        </div>

        {/* Stat 2 — reviews */}
        <div
          style={{
            padding: "16px 24px",
            borderRight: "1px solid rgba(240,240,232,0.1)",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity .6s ease .15s, transform .6s ease .15s",
          }}
          className="proofbar-divider"
        >
          <div style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1, color: "#fff", letterSpacing: "-0.02em" }}>
            +{reviews} ★★★★★
          </div>
          <div style={{ fontSize: 14, color: "rgba(240,240,232,0.55)", marginTop: 10, fontWeight: 500, letterSpacing: "0.02em" }}>
            avis 5 étoiles
          </div>
        </div>

        {/* Stat 3 — leads (shimmer wave) */}
        <div
          style={{
            padding: "16px 24px",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity .6s ease .3s, transform .6s ease .3s",
          }}
        >
          <div
            className={inView ? "shimmer-text" : ""}
            style={{
              fontFamily: "var(--font-serif, 'Instrument Serif', serif)",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              /* fallback colour — overridden by shimmer when active */
              color: "#fff",
            }}
          >
            3–5 leads
          </div>
          <div style={{ fontSize: 14, color: "rgba(240,240,232,0.55)", marginTop: 10, fontWeight: 500, letterSpacing: "0.02em" }}>
            qualifiés par mois
          </div>
        </div>
      </div>

      <style>{`
        /* Shimmer wave — only fires after inView */
        .shimmer-text {
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #ffffff 30%,
            #5EFFC6 48%,
            #a78bfa 55%,
            #ffffff 70%,
            #ffffff 100%
          );
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer-wave 3s linear infinite;
        }
        @keyframes shimmer-wave {
          0%   { background-position: 200% center; }
          100% { background-position: -50% center; }
        }

        @media (max-width: 700px) {
          .proofbar-grid { grid-template-columns: 1fr !important; }
          .proofbar-divider { border-right: none !important; border-bottom: 1px solid rgba(240,240,232,0.1) !important; }
        }
      `}</style>
    </div>
  );
}
