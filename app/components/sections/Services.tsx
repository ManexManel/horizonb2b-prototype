"use client";

const SERVICES = [
  {
    badge: "Lead Gen",
    logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/672162c3db3f964652a35153_Horizon-sous-logo-rvb-classic-AI.png",
    title: "Génération de leads LinkedIn & Email",
    items: ["Approche LinkedIn personnalisée", "Prospection email ciblée", "Création de listes de prospects qualifiés", "Prise de rendez-vous de bout en bout"],
    featured: false,
  },
  {
    badge: "Signature",
    logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/66c2270f888fed6d0ce1b05b_Horizon-sous-logo-rvb-black-Personal-Branding.png",
    title: "Construisez une présence qu'on retient",
    items: ["Refonte de profil LinkedIn qui vous positionne en leader", "Contenu qui construit votre voix & votre visibilité", "Croissance proactive du réseau & outreach chaleureux", "Suivi mensuel avec François"],
    featured: true,
  },
  {
    badge: "Formation",
    logo: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d776c1/66c2270f76eba43eb8e19b5c_Horizon-sous-logo-rvb-black-Academy.png",
    title: "Maîtrisez LinkedIn pour votre business",
    items: ["Formation social selling LinkedIn", "Ateliers personal branding", "Sessions stratégiques avancées", "Matériel pédagogique inclus"],
    featured: false,
  },
];

export default function Services() {
  return (
    <section style={{ padding: "40px 0 120px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="services-grid">
          {SERVICES.map((svc, i) => (
            <article key={i} className="svc-card" style={{
              background: svc.featured ? "var(--ink)" : "var(--white)",
              border: `1px solid ${svc.featured ? "var(--ink)" : "var(--line)"}`,
              borderRadius: 16, padding: "36px 32px 32px",
              display: "flex", flexDirection: "column",
              transition: "all .3s", position: "relative", overflow: "hidden",
              color: svc.featured ? "var(--bg)" : "var(--ink)",
            }}>
              {/* Badge */}
              <span style={{ position: "absolute", top: 20, right: 20, fontSize: 11, fontWeight: 700, textTransform: "uppercase" as const, padding: "4px 8px", background: "var(--primary)", color: "#fff", borderRadius: 4, letterSpacing: "0.05em" }}>{svc.badge}</span>

              {/* Logo */}
              <div style={{ height: 56, display: "flex", alignItems: "center", marginBottom: 24 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={svc.logo} alt={svc.title} style={{ maxHeight: 56, width: "auto", objectFit: "contain", filter: svc.featured ? "brightness(0) invert(1)" : "none", opacity: svc.featured ? 0.9 : 1 }} />
              </div>

              <h3 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 20, color: svc.featured ? "var(--white)" : "var(--ink)" }}>{svc.title}</h3>

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 32, flex: 1 }}>
                {svc.items.map((item, j) => (
                  <li key={j} style={{ fontSize: 15, color: svc.featured ? "rgba(255,255,255,0.8)" : "var(--ink-3)", paddingLeft: 24, position: "relative", lineHeight: 1.45 }}>
                    <span style={{ position: "absolute", left: 0, top: 7, width: 14, height: 8, borderLeft: "2px solid var(--primary)", borderBottom: "2px solid var(--primary)", transform: "rotate(-45deg)", display: "block", filter: svc.featured ? "brightness(1.4)" : "none" }} />
                    {item}
                  </li>
                ))}
              </ul>

              <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: svc.featured ? "var(--primary)" : "var(--primary-deep)", paddingTop: 20, borderTop: `1px solid ${svc.featured ? "rgba(255,255,255,0.15)" : "var(--line)"}`, transition: "gap .2s" }}
                onMouseEnter={e => (e.currentTarget.style.gap = "14px")}
                onMouseLeave={e => (e.currentTarget.style.gap = "8px")}
              >En savoir plus <span>→</span></a>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .svc-card:hover { transform: translateY(-4px); box-shadow: 0 24px 50px -20px rgba(99,56,222,0.25); border-color: var(--primary) !important; }
        @media (max-width: 920px) { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
