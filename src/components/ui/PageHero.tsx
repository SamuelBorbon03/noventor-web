import Link from "next/link";
import { Badge } from "./Badge";
import { Reveal } from "./Reveal";
import { SectionWrapper } from "./SectionWrapper";

interface PageHeroProps {
  /** Texto pequeño en mayúsculas — categoría de la página. */
  eyebrow: string;
  /** Título principal de la página (H1). */
  headline: string;
  /** Bajada opcional bajo el headline. */
  subtitle?: string;
  /** ID para anclas internas. */
  id?: string;
  /** Ruta del botón "Volver". Default: "/" (home). */
  backHref?: string;
  /** Label del botón "Volver". Default: "Volver al inicio". */
  backLabel?: string;
}

/**
 * PageHero — header de páginas interiores. Más bajo que el hero del home,
 * mantiene la familia visual (badge, ivory headline, regla oro).
 * Incluye un "Volver" discreto arriba-izquierda.
 */
export function PageHero({
  eyebrow,
  headline,
  subtitle,
  id,
  backHref = "/",
  backLabel = "Volver al inicio",
}: PageHeroProps) {
  return (
    <SectionWrapper id={id} tone="dark" spacing="lg">
      <div className="max-w-[820px]">
        <Reveal>
          <Link
            href={backHref}
            className="group inline-flex items-center gap-2 text-small text-ivory/55 hover:text-gold transition-colors mb-10"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5"
            >
              ←
            </span>
            <span>{backLabel}</span>
          </Link>
        </Reveal>
        <Reveal delay={60}>
          <Badge tone="gold">{eyebrow}</Badge>
        </Reveal>
        <Reveal delay={140}>
          <h1 className="mt-6 text-h1 text-ivory font-bold">{headline}</h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={220}>
            <p className="mt-5 text-body-l text-ivory/75 max-w-[680px]">{subtitle}</p>
          </Reveal>
        )}
        <Reveal delay={300} className="mt-10 h-px w-28 bg-gold-gradient" />
      </div>
    </SectionWrapper>
  );
}
