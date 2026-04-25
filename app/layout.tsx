import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "./contexts/ModalContext";
import LeadModal from "./components/LeadModal";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://horizonb2b-prototype-sntd.vercel.app"),
  title: "Horizon B2B — Leads LinkedIn pour fondateurs B2B",
  description:
    "Agence LinkedIn à Montréal. On positionne les fondateurs B2B comme la référence de leur industrie pour attirer 3–5 leads qualifiés par mois.",
  openGraph: {
    title: "Horizon B2B — Leads LinkedIn pour fondateurs B2B",
    description:
      "Agence LinkedIn à Montréal. On positionne les fondateurs B2B comme la référence de leur industrie pour attirer 3–5 leads qualifiés par mois.",
    url: "https://horizonb2b-prototype-sntd.vercel.app",
    siteName: "Horizon B2B",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Horizon B2B — Positionnement LinkedIn pour fondateurs B2B",
      },
    ],
    type: "website",
    locale: "fr_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Horizon B2B — Leads LinkedIn pour fondateurs B2B",
    description:
      "On positionne les fondateurs B2B comme la référence de leur industrie. 3–5 leads qualifiés/mois.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

// JSON-LD: Organization
const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Horizon B2B",
  url: "https://horizonb2b.com",
  logo: "https://horizonb2b.com/favicon.svg",
  foundingDate: "2018",
  founder: {
    "@type": "Person",
    name: "François Bernier",
    sameAs: "https://www.linkedin.com/in/francoisbernier",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montréal",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    url: "https://horizonb2b.com/#contact",
  },
};

// JSON-LD: ProfessionalService
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Horizon B2B",
  description:
    "Agence de positionnement LinkedIn pour fondateurs et dirigeants B2B. Résultats : 3–5 leads qualifiés par mois.",
  url: "https://horizonb2b.com",
  founder: { "@type": "Person", name: "François Bernier" },
  areaServed: { "@type": "Country", name: "Canada" },
  priceRange: "Sur devis",
};

// JSON-LD: FAQ
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Est-ce que ça marche si je ne suis pas actif sur LinkedIn ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. La majorité de nos clients partaient de zéro. On reconstruit tout.",
      },
    },
    {
      "@type": "Question",
      name: "Combien de temps avant de voir des résultats ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "30 à 60 jours pour les premiers leads. Accélération à partir du 3e mois.",
      },
    },
    {
      "@type": "Question",
      name: "Vous écrivez le contenu à ma place ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, dans votre voix. Moins d'une heure par semaine de votre temps.",
      },
    },
    {
      "@type": "Question",
      name: "Quel est l'investissement ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chaque mandat est personnalisé. Planifiez un appel pour le savoir.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`h-full ${instrumentSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ background: "var(--bg)", color: "var(--ink)" }}>
        <ModalProvider>
          {children}
          <LeadModal />
        </ModalProvider>
      </body>
    </html>
  );
}
