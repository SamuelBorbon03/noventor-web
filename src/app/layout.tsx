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
  openGraph: {
    title: "Noventor",
    description: "Progreso, investigación y solución.",
    url: "https://noventor.com",
    siteName: "Noventor",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noventor",
    description: "Transformamos problemáticas reales en soluciones de alto impacto.",
  },
  robots: {
    // Pre-lanzamiento: sin indexar hasta go-live.
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Header />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
