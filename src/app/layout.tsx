import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/ui/PageTransition";

// Inter — tipografía principal (self-hosted automáticamente por next/font/google)
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Playfair — reservada para momentos puntuales (cierre de página, citas)
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noventor.co"),
  alternates: {
    canonical: "/",
  },
  title: "Noventor — Transformamos problemáticas reales en soluciones de alto impacto",
  description:
    "Noventor investiga las problemáticas que frenan el progreso de empresas y sectores, las comprende y las transforma en soluciones estratégicas y tecnológicas.",
  keywords: [
    "Noventor",
    "investigación aplicada",
    "innovación",
    "progreso empresarial",
    "soluciones tecnológicas",
  ],
  authors: [{ name: "Noventor" }],
  verification: {
    google: "iUsJR3bD8VKz_w-MSI2sxg-Uf5IQyz9mLC3_g1O2B08",
  },
  openGraph: {
    title: "Noventor — Transformamos problemáticas reales en soluciones de alto impacto",
    description:
      "Investigamos las problemáticas que frenan el progreso de empresas y sectores, y las transformamos en soluciones estratégicas y tecnológicas.",
    url: "https://noventor.co",
    siteName: "Noventor",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Noventor — Transformamos problemáticas reales en soluciones de alto impacto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noventor — Transformamos problemáticas reales en soluciones de alto impacto",
    description: "Transformamos problemáticas reales en soluciones de alto impacto.",
    images: ["/og.png"],
  },
  robots: {
    // Go-live: indexación pública abierta a buscadores.
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Noventor",
  legalName: "Noventor S.A.S",
  url: "https://noventor.co",
  logo: "https://noventor.co/icon.png",
  image: "https://noventor.co/og.png",
  description:
    "Noventor investiga las problemáticas que frenan el progreso de empresas y sectores, las comprende y las transforma en soluciones estratégicas y tecnológicas.",
  slogan: "Transformamos problemáticas reales en soluciones de alto impacto.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogotá",
    addressCountry: "CO",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
