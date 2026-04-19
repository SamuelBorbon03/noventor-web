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
}

/**
 * PageHero — header de páginas interiores. Más bajo que el hero del home,
 * mantiene la familia visual (badge, ivory headline, regla oro).
 */
export function PageHero({ eyebrow, headline, subtitle, id }: PageHeroProps) {
  return (
    <SectionWrapper id={id} tone="dark" spacing="lg">
      <div className="max-w-[820px]">
        <Reveal>
          <Badge tone="gold">{eyebrow}</Badge>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-6 text-h1 text-ivory font-bold">{headline}</h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={160}>
            <p className="mt-5 text-body-l text-ivory/75 max-w-[680px]">{subtitle}</p>
          </Reveal>
        )}
        <Reveal delay={240} className="mt-10 h-px w-28 bg-gold-gradient" />
      </div>
    </SectionWrapper>
  );
}
