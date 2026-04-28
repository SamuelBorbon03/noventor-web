"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { NAV_LINKS } from "./nav-config";

/**
 * Footer — 3 columnas editoriales (Sitio · Marcas · Contacto) + firma + legal.
 * Los hrefs externos quedan en "#" hasta que el usuario defina routing real
 * (ver memoria project_web_hyperlinks_pending).
 */
export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // El panel /admin tiene chrome propio (AdminShell); no mostramos footer público ahí.
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-border-soft bg-obsidian">
      <Container>
        {/* ─── Propósito + wordmark ─── */}
        <div className="py-14 border-b border-border-soft">
          <Wordmark tone="ivory" size="md" withSymbol />
          <p className="mt-5 text-body-l text-ivory/75 max-w-[520px] leading-relaxed">
            Diseñamos herramientas tecnológicas para organizaciones que quieren crecer. Hoy en educación. Mañana en cada sector que lo necesite.
          </p>
          <p className="mt-4 text-caption uppercase tracking-[0.22em] text-gold">
            Tecnología · Progreso · Impacto
          </p>
        </div>

        {/* ─── 3 columnas ─── */}
        <div className="py-14 grid md:grid-cols-3 gap-10 md:gap-12">
          {/* Col 1 · Sitio */}
          <div>
            <div className="text-caption uppercase tracking-[0.22em] text-ivory/50 mb-5">Sitio</div>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-small text-ivory/75 hover:text-gold transition-colors">
                  Inicio
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-small text-ivory/75 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contacto" className="text-small text-ivory/75 hover:text-gold transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 · Herramientas */}
          <div>
            <div className="text-caption uppercase tracking-[0.22em] text-ivory/50 mb-5">Herramientas</div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={process.env.NEXT_PUBLIC_AULENTRA_URL ?? "http://localhost:3001"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-small text-ivory/75 hover:text-gold transition-colors"
                >
                  Aulentra
                  <span aria-hidden="true" className="text-ivory/45">↗</span>
                </a>
                <p className="mt-1 text-caption text-ivory/40 tracking-[0.08em] uppercase">
                  Plataforma educativa
                </p>
              </li>
            </ul>
            <p className="mt-6 text-small text-ivory/45 italic max-w-[260px] leading-relaxed">
              Nuevas herramientas cuando los problemas lo justifiquen.
            </p>
          </div>

          {/* Col 3 · Contacto */}
          <div>
            <div className="text-caption uppercase tracking-[0.22em] text-ivory/50 mb-5">Contacto</div>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-small text-ivory/75 hover:text-gold transition-colors">
                  contacto@noventor.com
                </a>
              </li>
              <li>
                <a href="#" className="text-small text-ivory/75 hover:text-gold transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <span className="text-small text-ivory/75">Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ─── Línea final: copyright + legal ─── */}
        <div className="py-6 border-t border-border-soft flex flex-col md:flex-row gap-3 md:gap-0 md:items-center md:justify-between">
          <p className="text-small text-ivory/45">
            © {currentYear} Noventor. Todos los derechos reservados.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2 text-small text-ivory/45">
            <Link href="#" className="hover:text-gold transition-colors">Aviso legal</Link>
            <Link href="#" className="hover:text-gold transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-gold transition-colors">Términos</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
