"use client";

const POSTS = [
  {
    img: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67df158249dbae6f923701d3_ben-sweet-2LowviVHZ-E-unsplash.jpg",
    date: "23 mars 2025",
    title: "Personal Branding LinkedIn : attirer des clients sans les courir",
    excerpt: "En 2025, votre personal brand sur LinkedIn n'est plus « nice to have » — c'est la clé de croissance durable de votre business.",
  },
  {
    img: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67df165194c6b7a5e28a6d6f_alexander-shatov-9Zjd7PE_FRM-unsplash.jpg",
    date: "22 mars 2025",
    title: "Social Selling LinkedIn 2025 : IA & personnalisation pour closer plus",
    excerpt: "Comment combiner IA, automatisation et touche humaine pour maîtriser le social selling cette année.",
  },
  {
    img: "https://cdn.prod.website-files.com/66b3e99d607b5d1305d7777f/67df16fe9a2cc4e976405319_mario-verduzco-Rn6n5Lh1BdA-unsplash.jpg",
    date: "22 mars 2025",
    title: "Le Playbook Personal Brand 2025 : autorité, leads, croissance",
    excerpt: "Établissez votre autorité, attirez des leads B2B organiquement, transformez votre brand en machine de croissance.",
  },
];

export default function Blog() {
  return (
    <section style={{ padding: "40px 0 120px" }} id="blog">
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px" }}>
        <div style={{ maxWidth: 900, marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: 20 }}>
            <span style={{ width: 24, height: 1, background: "var(--primary-deep)", display: "inline-block" }} />
            Blogue
          </div>
          <h2 style={{ fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1, textWrap: "balance" } as React.CSSProperties}>
            Des idées, des{" "}
            <em style={{ fontFamily: "var(--font-serif, 'Instrument Serif', serif)", fontWeight: 400, fontStyle: "italic", color: "var(--primary-deep)" }}>playbooks</em>
            , du terrain.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="blog-grid">
          {POSTS.map((p, i) => (
            <a key={i} href="#" className="blog-card" style={{ display: "flex", flexDirection: "column", transition: "all .3s", color: "var(--ink)" }}>
              <div style={{ aspectRatio: "16/10", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s" }} className="blog-img" loading="lazy" />
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 500, textTransform: "uppercase" as const, letterSpacing: "0.08em", marginBottom: 10 }}>{p.date}</div>
              <h4 className="blog-title" style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.25, marginBottom: 12, transition: "color .2s" }}>{p.title}</h4>
              <p style={{ fontSize: 14, color: "var(--ink-3)", lineHeight: 1.5, marginBottom: 16 }}>{p.excerpt}</p>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--primary-deep)", display: "inline-flex", alignItems: "center", gap: 6, marginTop: "auto" }}>Lire l'article →</span>
            </a>
          ))}
        </div>
      </div>
      <style>{`
        .blog-card:hover .blog-img { transform: scale(1.04); }
        .blog-card:hover .blog-title { color: var(--primary-deep); }
        @media (max-width: 920px) { .blog-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
