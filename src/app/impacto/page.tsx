import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { impacto } from "@/content/impacto";

export const metadata: Metadata = {
  title: "Áreas de impacto — Noventor",
  description: impacto.hero.subtitle,
};

export default function ImpactoPage() {
  const sector = impacto.sectorActivo;

  return (
    <>
      <PageHero
        eyebrow={impacto.hero.eyebrow}
        headline={impacto.hero.headline}
        subtitle={impacto.hero.subtitle}
      />

      {/* ─── Sector activo · Educación / Aulentra ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal>
          <div className="flex items-baseline gap-4">
            <Badge tone="gold">{sector.eyebrow}</Badge>
            <span className="font-mono text-caption uppercase tracking-[0.18em] text-ivory/45">{sector.estado}</span>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold">{sector.nombre}</h2>
        </Reveal>

        <Reveal delay={200} className="mt-10">
          <div className="p-7 md:p-9 rounded-card bg-surface border border-gold/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />

            <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-8">
              <div>
                <div className="text-caption uppercase tracking-[0.18em] text-ivory/50 mb-2">{sector.problematica.label}</div>
                <p className="text-small text-ivory/85 leading-relaxed">{sector.problematica.body}</p>
                <p className="mt-3 text-small text-ivory/60 italic leading-relaxed">{sector.problematica.consequence}</p>
              </div>
              <div>
                <div className="text-caption uppercase tracking-[0.18em] text-ivory/50 mb-2">{sector.investigacion.label}</div>
                <p className="text-small text-ivory/85 leading-relaxed">{sector.investigacion.body}</p>
              </div>
              <div>
                <div className="text-caption uppercase tracking-[0.18em] text-gold mb-2">{sector.solucion.label}</div>
                <div className="text-h3 font-bold text-ivory mb-1">{sector.solucion.brand}</div>
                <div className="text-caption uppercase tracking-[0.14em] text-ivory/50 mb-3">{sector.solucion.tagline}</div>
                <p className="text-small text-ivory leading-relaxed mb-3">{sector.solucion.body}</p>
                <p className="text-small text-ivory/70 italic leading-relaxed">{sector.solucion.claim}</p>
              </div>
            </div>

            <Button href={sector.solucion.cta.href} variant="link">{sector.solucion.cta.label}</Button>
          </div>
        </Reveal>
      </SectionWrapper>

      {/* ─── Próximos sectores ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{impacto.proximos.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <p className="mt-6 text-body-l text-ivory/75 max-w-[820px]">{impacto.proximos.body}</p>
        </Reveal>

        <Reveal delay={200} className="mt-10 max-w-[780px]">
          <p className="font-serif italic text-body-l text-gold border-l-2 border-gold pl-5">{impacto.cierre}</p>
        </Reveal>
      </SectionWrapper>
    </>
  );
}
