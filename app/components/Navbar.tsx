"use client";

import { useEffect, useState } from "react";
import { useModal } from "../contexts/ModalContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openModal } = useModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(240,240,232,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--line)" : "transparent"}`,
        transition: "all .35s",
      }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 0", gap: 32 }}>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900, letterSpacing: "-0.01em", fontSize: 18, color: scrolled ? "var(--ink)" : "#fff" }}>
              <span style={{ width: 32, height: 32, background: "var(--primary)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 14 }}>H</span>
              Horizon B2B
            </a>

            <nav style={{ display: "flex", gap: 28, alignItems: "center" }} className="hn-desktop">
              {[["#services","Services"],["#process","Méthode"],["#reviews","Clients"],["#faq","FAQ"]].map(([h,l]) => (
                <a key={h} href={h} style={{ fontSize: 14, fontWeight: 500, color: scrolled ? "var(--ink-2)" : "rgba(255,255,255,0.85)", transition: "color .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = scrolled ? "var(--primary-deep)" : "#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color = scrolled ? "var(--ink-2)" : "rgba(255,255,255,0.85)")}
                >{l}</a>
              ))}
            </nav>

            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button onClick={openModal} className="hn-cta" style={{
                padding: "11px 20px",
                background: scrolled ? "var(--ink)" : "rgba(255,255,255,0.15)",
                color: "#fff",
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 14,
                border: scrolled ? "1px solid var(--ink-2)" : "1px solid rgba(255,255,255,0.35)",
                backdropFilter: scrolled ? "none" : "blur(8px)",
                transition: "all .25s",
                cursor: "pointer",
                fontFamily: "inherit",
              }}>
                Planifier un appel découverte
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
                className="hn-burger"
                style={{
                  width: 44, height: 44, borderRadius: 8,
                  border: scrolled ? "1px solid var(--line)" : "1px solid rgba(255,255,255,0.3)",
                  background: scrolled ? "var(--white)" : "rgba(255,255,255,0.1)",
                  alignItems: "center", justifyContent: "center",
                  cursor: "pointer", display: "none",
                }}>
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                  {menuOpen
                    ? <><line x1="1" y1="1" x2="17" y2="13" stroke={scrolled ? "var(--ink)" : "#fff"} strokeWidth="2" strokeLinecap="round"/><line x1="17" y1="1" x2="1" y2="13" stroke={scrolled ? "var(--ink)" : "#fff"} strokeWidth="2" strokeLinecap="round"/></>
                    : <><line x1="0" y1="1" x2="18" y2="1" stroke={scrolled ? "var(--ink)" : "#fff"} strokeWidth="2" strokeLinecap="round"/><line x1="0" y1="7" x2="18" y2="7" stroke={scrolled ? "var(--ink)" : "#fff"} strokeWidth="2" strokeLinecap="round"/><line x1="0" y1="13" x2="18" y2="13" stroke={scrolled ? "var(--ink)" : "#fff"} strokeWidth="2" strokeLinecap="round"/></>
                  }
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 99,
        background: "var(--bg)", padding: "88px 28px 40px",
        display: "flex", flexDirection: "column", gap: 8,
        transform: menuOpen ? "translateY(0)" : "translateY(-100%)",
        transition: "transform .35s cubic-bezier(.2,.8,.2,1)",
        pointerEvents: menuOpen ? "auto" : "none",
      }}>
        {[["#services","Services"],["#process","Méthode"],["#reviews","Clients"],["#faq","FAQ"]].map(([h,l]) => (
          <a key={h} href={h} onClick={() => setMenuOpen(false)} style={{ padding: "18px 0", fontSize: 24, fontWeight: 500, color: "var(--ink)", borderBottom: "1px solid var(--line)", letterSpacing: "-0.02em" }}>{l}</a>
        ))}
        <button onClick={() => { setMenuOpen(false); openModal(); }} style={{ marginTop: 24, textAlign: "center", padding: 18, fontSize: 15, background: "var(--ink)", color: "var(--bg)", borderRadius: 10, fontWeight: 500, border: "none", cursor: "pointer", fontFamily: "inherit", width: "100%" }}>
          Planifier un appel découverte
        </button>
      </div>

      <style>{`
        @media (max-width: 980px) { .hn-desktop { display: none !important; } .hn-burger { display: flex !important; } }
        .hn-cta:hover { background: var(--primary-deep) !important; border-color: var(--primary-deep) !important; color: #fff !important; transform: translateY(-1px); }
      `}</style>
    </>
  );
}
