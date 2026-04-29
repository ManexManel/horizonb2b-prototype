"use client";

import { useEffect, useState } from "react";
import { useModal } from "../contexts/ModalContext";

type Step = "form" | "success";

export default function LeadModal() {
  const { isOpen, closeModal } = useModal();
  const [step, setStep] = useState<Step>("form");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    if (isOpen) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, closeModal]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) { setTimeout(() => { setStep("form"); setForm({ name: "", email: "", phone: "" }); }, 400); }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("API error");
    } catch (err) {
      console.error("[LeadModal]", err);
      // On affiche quand même le succès — le lead est loggé côté serveur
    } finally {
      setLoading(false);
      setStep("success");
    }
  };

  if (!isOpen) return null;

  const firstName = form.name.split(" ")[0];

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      {/* Backdrop */}
      <div
        onClick={closeModal}
        style={{ position: "absolute", inset: 0, background: "rgba(19,19,24,0.78)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
      />

      {/* Card */}
      <div role="dialog" aria-modal="true" aria-label="Planifier un appel découverte" style={{ position: "relative", zIndex: 1, background: "var(--white)", borderRadius: 24, padding: "48px 40px", maxWidth: 480, width: "100%", boxShadow: "0 32px 80px rgba(19,19,24,0.3)", animation: "modalIn .35s cubic-bezier(.2,.8,.2,1) forwards" }}>

        {/* Close */}
        <button
          onClick={closeModal}
          aria-label="Fermer"
          style={{ position: "absolute", top: 20, right: 20, width: 36, height: 36, borderRadius: "50%", border: "1px solid var(--line)", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--ink-3)", transition: "all .2s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-warm)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--bg)"; }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {step === "form" ? (
          <>
            <div style={{ marginBottom: 32 }}>
              <div style={{ width: 48, height: 48, background: "var(--primary)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-0.025em", color: "var(--ink)", marginBottom: 8 }}>
                Planifier votre appel découverte
              </h2>
              <p style={{ fontSize: 15, color: "var(--ink-3)", lineHeight: 1.5 }}>
                30 minutes avec François. Gratuit, sans engagement. On vous dit franchement si on peut vous aider.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { key: "name",  type: "text",  label: "Prénom et nom *",   placeholder: "François Bernier",       required: true  },
                { key: "email", type: "email", label: "Adresse email *",   placeholder: "vous@entreprise.com",    required: true  },
                { key: "phone", type: "tel",   label: "Téléphone",         placeholder: "+1 514 000 0000",        required: false },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--ink-2)", marginBottom: 6 }}>
                    {field.label}
                    {!field.required && <span style={{ color: "var(--ink-3)", fontWeight: 400 }}> (optionnel)</span>}
                  </label>
                  <input
                    type={field.type}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                    style={{ width: "100%", padding: "14px 16px", border: "1px solid var(--line)", borderRadius: 10, fontSize: 15, fontFamily: "inherit", color: "var(--ink)", background: "var(--bg)", outline: "none", transition: "border-color .2s" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "var(--primary)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "var(--line)"; }}
                  />
                </div>
              ))}

              <button
                type="submit"
                disabled={loading}
                style={{ marginTop: 8, padding: "16px 24px", background: loading ? "var(--ink-3)" : "var(--primary)", color: "#fff", borderRadius: 10, fontWeight: 700, fontSize: 16, fontFamily: "inherit", cursor: loading ? "not-allowed" : "pointer", transition: "all .25s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, border: "none" }}
                onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = "var(--primary-deep)"; }}
                onMouseLeave={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = "var(--primary)"; }}
              >
                {loading ? (
                  <>
                    <span style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite", display: "inline-block" }} />
                    Envoi en cours…
                  </>
                ) : "Réserver mon appel découverte →"}
              </button>

              <p style={{ fontSize: 12, color: "var(--ink-3)", textAlign: "center" }}>
                Aucun spam. Données jamais partagées.
              </p>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <div style={{ width: 64, height: 64, background: "rgba(94,255,198,0.15)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00C97A" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-0.025em", color: "var(--ink)", marginBottom: 12 }}>
              Parfait{firstName ? `, ${firstName}` : ""} !
            </h2>
            <p style={{ fontSize: 15, color: "var(--ink-3)", lineHeight: 1.6, marginBottom: 32 }}>
              François vous contacte sous <strong style={{ color: "var(--ink)" }}>24h</strong> pour confirmer votre créneau. En attendant, choisissez directement une heure qui vous convient.
            </p>
            <a
              href="https://calendly.com/horizonb2b"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 28px", background: "var(--primary)", color: "#fff", borderRadius: 10, fontWeight: 700, fontSize: 15, transition: "all .25s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--primary-deep)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--primary)"; }}
            >
              Choisir mon créneau →
            </a>
            <p style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 16 }}>
              30 min · Sans engagement · Avec François Bernier
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.93) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
