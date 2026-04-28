import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Provisional } from "@/components/ui/Provisional";
import { CycleSection } from "@/components/sections/CycleSection";
import { nosotros } from "@/content/nosotros";

export const metadata: Metadata = {
  title: "Sobre Noventor — Identidad institucional",
  description:
    "Visión, misión, propósito, valores y principios de actuación de Noventor.",
};

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow={nosotros.hero.eyebrow}
        headline={nosotros.hero.headline}
        subtitle={nosotros.hero.subtitle}
      />

      {/* ─── Visión + Misión ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <Reveal>
            <Badge tone="gold">{nosotros.vision.eyebrow}</Badge>
            <p className="mt-6 text-body-l text-ivory leading-relaxed">{nosotros.vision.body}</p>
          </Reveal>
          <Reveal delay={120}>
            <Badge tone="gold">{nosotros.mision.eyebrow}</Badge>
            <p className="mt-6 text-body-l text-ivory leading-relaxed">{nosotros.mision.body}</p>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ─── Propósito · Eslogan · Concepto ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid md:grid-cols-3 gap-6">
          {nosotros.declaraciones.map((d, i) => (
            <Reveal key={d.label} delay={i * 100}>
              <div className="pt-5 border-t-2 border-gold/40">
                <div className="text-caption uppercase tracking-[0.22em] text-gold mb-3">{d.label}</div>
                <p className="font-serif italic text-body-l text-ivory leading-snug">{d.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ─── Identidad · qué es / qué no es ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{nosotros.identidad.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[820px]">{nosotros.identidad.headline}</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-body-l text-ivory/85 max-w-[780px]">{nosotros.identidad.quees}</p>
        </Reveal>

        <div className="mt-12">
          <div className="text-caption uppercase tracking-[0.22em] text-gold mb-4">Lo que Noventor no es</div>
          <div className="border-t border-border-soft">
            {nosotros.identidad.queNoEs.map((it, i) => (
              <Reveal key={it.label} delay={(i % 3) * 60}>
                <div className="grid grid-cols-[auto_1fr] md:grid-cols-[260px_1fr] gap-x-6 gap-y-1 py-5 border-b border-border-soft items-baseline">
                  <div className="text-body text-ivory font-semibold">{it.label}</div>
                  <p className="col-span-2 md:col-span-1 text-small text-ivory/70 leading-relaxed">{it.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── Ciclo · Cómo trabajamos (migrado desde /enfoque · Sprint A) ─── */}
      <SectionWrapper id="ciclo" tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{nosotros.ciclo.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[820px]">{nosotros.ciclo.headline}</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-body-l text-ivory/75 max-w-[760px]">{nosotros.ciclo.subtitle}</p>
        </Reveal>

        <div className="mt-12">
          <CycleSection steps={nosotros.ciclo.steps} helper={nosotros.ciclo.helper} />
        </div>

        <Reveal delay={500} className="mt-10 max-w-[780px]">
          <p className="text-body text-ivory/55 italic">{nosotros.ciclo.closer}</p>
        </Reveal>
      </SectionWrapper>

      {/* ─── 7 valores ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{nosotros.valores.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{nosotros.valores.headline}</h2>
        </Reveal>

        <div className="mt-10 border-t border-border-soft">
          {nosotros.valores.items.map((v, i) => (
            <Reveal key={v.n} delay={(i % 3) * 60}>
              <div className="grid grid-cols-[auto_1fr] md:grid-cols-[60px_320px_1fr] gap-x-6 gap-y-1.5 py-6 border-b border-border-soft items-baseline">
                <div className="font-mono text-caption text-gold tracking-wider">{v.n}</div>
                <div className="text-h3 text-ivory font-bold">{v.title}</div>
                <p className="col-span-2 md:col-span-1 text-small text-ivory/75 leading-relaxed">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ─── Tono ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{nosotros.tono.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[820px]">{nosotros.tono.headline}</h2>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {nosotros.tono.items.map((t, i) => (
            <Reveal key={t.label} delay={(i % 5) * 80}>
              <div className="pt-4 border-t border-gold/40">
                <div className="text-h3 font-bold text-ivory mb-2">{t.label}</div>
                <p className="text-small text-ivory/70 leading-relaxed">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ─── Equipo · PROVISIONAL ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge tone="neutral">{nosotros.equipo.eyebrow}</Badge>
            <Provisional />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{nosotros.equipo.headline}</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-body-l text-ivory/85 max-w-[760px]">{nosotros.equipo.body}</p>
        </Reveal>
        <Reveal delay={240} className="mt-6 max-w-[760px]">
          <p className="text-small text-ivory/55 italic">{nosotros.equipo.nota}</p>
        </Reveal>
      </SectionWrapper>

      {/* ─── Historia · PROVISIONAL ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge tone="neutral">{nosotros.historia.eyebrow}</Badge>
            <Provisional />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{nosotros.historia.headline}</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-body-l text-ivory/85 max-w-[760px]">{nosotros.historia.body}</p>
        </Reveal>
        <Reveal delay={240} className="mt-6 max-w-[760px]">
          <p className="text-small text-ivory/55 italic">{nosotros.historia.nota}</p>
        </Reveal>
      </SectionWrapper>
    </>
  );
}
