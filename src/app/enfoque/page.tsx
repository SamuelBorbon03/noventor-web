import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { enfoque } from "@/content/enfoque";

export const metadata: Metadata = {
  title: "Enfoque — Noventor",
  description: enfoque.hero.subtitle,
};

export default function EnfoquePage() {
  return (
    <>
      <PageHero
        eyebrow={enfoque.hero.eyebrow}
        headline={enfoque.hero.headline}
        subtitle={enfoque.hero.subtitle}
      />

      {/* ─── Tres pilares ─── */}
      <SectionWrapper id="pilares" tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{enfoque.pilares.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{enfoque.pilares.headline}</h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {enfoque.pilares.items.map((p, i) => (
            <Reveal key={p.label} delay={i * 120}>
              <div className="pt-5 border-t border-gold/40">
                <div className="text-h2 font-bold bg-gold-gradient bg-clip-text text-transparent mb-1">{p.label}</div>
                <div className="text-caption uppercase tracking-[0.18em] text-ivory/55 mb-3">{p.meaning}</div>
                <p className="text-body text-ivory/80 leading-relaxed mb-4">{p.body}</p>
                <p className="text-small text-ivory/55 italic">Sin este pilar: {p.without}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400} className="mt-10">
          <p className="text-body text-ivory/55 italic">{enfoque.pilares.closer}</p>
        </Reveal>
      </SectionWrapper>

      {/* ─── Ciclo de 6 fases ─── */}
      <SectionWrapper id="ciclo" tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{enfoque.ciclo.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[820px]">{enfoque.ciclo.headline}</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-body-l text-ivory/75 max-w-[760px]">{enfoque.ciclo.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {enfoque.ciclo.steps.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 80}>
              <div className="pt-5 border-t border-gold/40">
                <div className="font-mono text-5xl md:text-6xl text-ivory/15 font-extralight leading-none mb-3 tracking-tight">{s.n}</div>
                <div className="text-h3 font-bold text-ivory mb-2">{s.title}</div>
                <p className="text-small text-ivory/70 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={500} className="mt-10 max-w-[780px]">
          <p className="text-body text-ivory/55 italic">{enfoque.ciclo.closer}</p>
        </Reveal>
      </SectionWrapper>

      {/* ─── Principios ─── */}
      <SectionWrapper id="principios" tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{enfoque.principios.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[820px]">{enfoque.principios.headline}</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-body-l text-ivory/75 max-w-[760px]">{enfoque.principios.subtitle}</p>
        </Reveal>

        <div className="mt-10 border-t border-border-soft">
          {enfoque.principios.items.map((p, i) => (
            <Reveal key={i} delay={(i % 3) * 60}>
              <div className="grid grid-cols-[auto_1fr] md:grid-cols-[60px_320px_1fr] gap-x-6 gap-y-1.5 py-5 border-b border-border-soft items-baseline">
                <div className="font-mono text-caption text-gold tracking-wider">{String(i + 1).padStart(2, "0")}</div>
                <div className="text-body text-ivory font-semibold">{p.title}</div>
                <p className="col-span-2 md:col-span-1 text-small text-ivory/70 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
