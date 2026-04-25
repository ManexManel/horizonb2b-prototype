"use client";

import { useInView } from "../../hooks/useInView";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Méthode", href: "#process" },
  { label: "Clients", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { ref, inView } = useInView(0.1);

  return (
    <footer
      ref={ref as React.RefObject<HTMLElement>}
      style={{ background: "var(--ink)", color: "var(--bg)", padding: "64px 0 40px", borderTop: "1px solid rgba(240,240,232,0.08)" }}
    >
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          {/* Top row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 40 }}>
            {/* Logo + description */}
            <div style={{ maxWidth: 320 }}>
              <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 900, fontSize: 18, letterSpacing: "-0.01em", color: "#fff", animation: "logo-pulse 3s ease-in-out infinite" }}>
                <span style={{ width: 32, height: 32, background: "var(--primary)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 14, flexShrink: 0 }}>H</span>
                Horizon B2B
              </a>
              <p style={{ fontSize: 14, color: "rgba(240,240,232,0.45)", marginTop: 12, lineHeight: 1.6 }}>
                Positionnement LinkedIn pour fondateurs et dirigeants B2B. Montréal, Québec.
              </p>
            </div>

            {/* Nav */}
            <nav style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
              {NAV_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ fontSize: 14, fontWeight: 500, color: "rgba(240,240,232,0.5)", transition: "color .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,240,232,0.5)")}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Divider */}
          <div style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(99,56,222,0.6), transparent)",
            opacity: inView ? 1 : 0,
            transform: inView ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "center",
            transition: "opacity .8s ease .2s, transform .8s ease .2s",
          }} />

          {/* Bottom */}
          <p style={{ fontSize: 13, color: "rgba(240,240,232,0.3)", textAlign: "center" }}>
            © 2026 Horizon B2B. Tous droits réservés. Montréal, Québec.
          </p>
        </div>
      </div>
    </footer>
  );
}
