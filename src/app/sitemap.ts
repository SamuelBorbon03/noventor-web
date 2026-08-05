import type { MetadataRoute } from "next";

const BASE = "https://noventor.co";

/**
 * Sitemap del sitio público de Noventor. Next.js lo sirve en /sitemap.xml.
 * Solo rutas públicas — el panel /admin queda fuera (y bloqueado en robots.txt).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
  }> = [
    { path: "",             priority: 1.0, changeFrequency: "weekly" },
    { path: "/capacidades",  priority: 0.9, changeFrequency: "monthly" },
    { path: "/herramientas", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nosotros",     priority: 0.8, changeFrequency: "monthly" },
    { path: "/contacto",     priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacidad",   priority: 0.3, changeFrequency: "yearly" },
    { path: "/terminos",     priority: 0.3, changeFrequency: "yearly" },
    { path: "/aviso-legal",  priority: 0.3, changeFrequency: "yearly" },
  ];

  return pages.map((p) => ({
    url: `${BASE}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
