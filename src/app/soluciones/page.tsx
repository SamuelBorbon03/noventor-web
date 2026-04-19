import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { soluciones } from "@/content/soluciones";

export const metadata: Metadata = {
  title: "Soluciones — Noventor",
  description: soluciones.hero.subtitle,
};

export default function SolucionesPage() {
  return (
    <>
      <PageHero
        eyebrow={soluciones.hero.eyebrow}
        headline={soluciones.hero.headline}
        subtitle={soluciones.hero.subtitle}
      />

      {/* ─── El modelo Noventor → Marca ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{soluciones.modelo.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{soluciones.modelo.headline}</h2>
        </Reveal>

        <div className="mt-10 grid md:grid-cols-5 gap-4 md:gap-3">
          {soluciones.modelo.pasos.map((paso, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="pt-4 border-t border-gold/40">
                <div className="font-mono text-caption text-gold tracking-wider mb-2">{String(i + 1).padStart(2, "0")}</div>
                <p className="text-small text-ivory leading-relaxed">{paso}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ─── Principios ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{soluciones.principios.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{soluciones.principios.headline}</h2>
        </Reveal>

        <div className="mt-10 grid md:grid-cols-3 gap-8">
          {soluciones.principios.items.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="pt-5 border-t border-border">
                <div className="text-h3 font-bold text-ivory mb-3">{p.title}</div>
                <p className="text-small text-ivory/75 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ─── Portfolio ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{soluciones.portfolio.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{soluciones.portfolio.headline}</h2>
        </Reveal>

        <div className="mt-10 space-y-6">
          {soluciones.portfolio.activas.map((m) => (
            <Reveal key={m.nombre}>
              <div className="p-7 md:p-9 rounded-card bg-surface border border-gold/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />
                <div className="flex items-baseline justify-between gap-4 mb-1">
                  <h3 className="text-h2 font-bold text-ivory">{m.nombre}</h3>
                  <span className="font-mono text-caption uppercase tracking-[0.18em] text-gold">{m.estado}</span>
                </div>
                <div className="text-caption uppercase tracking-[0.18em] text-ivory/55 mb-6">{m.sector} · {m.tagline}</div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-10 mb-6">
                  <div>
                    <div className="text-caption uppercase tracking-[0.18em] text-ivory/50 mb-2">Problemática</div>
                    <p className="text-small text-ivory/80 leading-relaxed">{m.problematica}</p>
                  </div>
                  <div>
                    <div className="text-caption uppercase tracking-[0.18em] text-gold mb-2">Solución</div>
                    <p className="text-small text-ivory leading-relaxed">{m.solucion}</p>
                  </div>
                </div>

                <Button href={m.link.href} variant="link">{m.link.label}</Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300} className="mt-10 max-w-[780px]">
          <p className="text-body text-ivory/65 leading-relaxed">{soluciones.portfolio.futuras.body}</p>
        </Reveal>
      </SectionWrapper>

      {/* ─── Criterios para nueva marca ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{soluciones.criterios.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{soluciones.criterios.headline}</h2>
        </Reveal>

        <div className="mt-10 max-w-[820px] border-t border-border-soft">
          {soluciones.criterios.items.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 60}>
              <div className="flex gap-4 py-4 border-b border-border-soft">
                <div className="font-mono text-caption text-gold tracking-wider min-w-[36px]">{String(i + 1).padStart(2, "0")}</div>
                <p className="text-body text-ivory/85 leading-relaxed">{it}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
