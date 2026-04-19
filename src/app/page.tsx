import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { landing } from "@/content/landing";
import { HeroContactForm } from "./HeroContactForm";
import { CycleSection } from "./CycleSection";

/**
 * Home Noventor (/) — "abrebocas" a todas las rutas interiores.
 * 6 secciones compactas que invitan a profundizar en /enfoque, /impacto,
 * /soluciones, /nosotros, /contacto.
 */
export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════ 01 · HERO ═══════════════════════ */}
      <SectionWrapper id="hero" tone="dark" spacing="xl">
        <div className="grid lg:grid-cols-[1fr_460px] gap-12 xl:gap-16 lg:items-stretch">
          {/* Izquierda · copy + promesas (ancladas al fondo para simetría) */}
          <div className="max-w-[680px] flex flex-col">
            <Reveal>
              <Badge tone="gold" className="mb-8">{landing.hero.eyebrow}</Badge>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-display text-ivory">{landing.hero.headline}</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-body-l text-ivory/75">{landing.hero.subtitle}</p>
            </Reveal>
            <Reveal delay={240} className="mt-8 flex flex-wrap gap-4">
              <Button href={landing.hero.ctaPrimary.href} variant="primary">{landing.hero.ctaPrimary.label}</Button>
              <Button href={landing.hero.ctaSecondary.href} variant="secondary">{landing.hero.ctaSecondary.label}</Button>
            </Reveal>
            <Reveal delay={320} className="mt-10 h-px w-28 bg-gold-gradient" />

            {/* Promesas al lead — ancladas al fondo en lg+ para emparejar con form */}
            <Reveal delay={420} className="mt-12 lg:mt-auto lg:pt-14">
              <div className="text-caption uppercase tracking-[0.22em] text-gold mb-3">
                {landing.heroPromesas.eyebrow}
              </div>
              <h3 className="text-h3 text-ivory font-bold mb-5">
                {landing.heroPromesas.headline}
              </h3>
              <ul className="space-y-3 max-w-[460px]">
                {landing.heroPromesas.items.map((item, i) => (
                  <li key={i} className="flex gap-3 text-body text-ivory/80 leading-relaxed">
                    <span aria-hidden="true" className="text-gold mt-[2px] shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Derecha · form B2B */}
          <Reveal delay={200}>
            <HeroContactForm />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ═══════════════════════ 02 · MANIFIESTO ═══════════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{landing.manifiesto.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-8 text-display text-ivory font-bold max-w-[900px] leading-[1.1]">
            {landing.manifiesto.headline}
          </h2>
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-10 font-serif italic text-h2 text-gold-soft border-l-2 border-gold pl-6 max-w-[780px]">
            {landing.manifiesto.quote}
          </p>
        </Reveal>
        <Reveal delay={280} className="mt-10">
          <Button href={landing.manifiesto.link.href} variant="link">
            {landing.manifiesto.link.label}
          </Button>
        </Reveal>
      </SectionWrapper>

      {/* ═══════════════════════ 03 · TRES PILARES ═══════════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{landing.pilares.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{landing.pilares.headline}</h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {landing.pilares.items.map((p, i) => (
            <Reveal key={p.label} delay={i * 120}>
              <div className="pt-5 border-t border-gold/40">
                <div className="text-h2 font-bold bg-gold-gradient bg-clip-text text-transparent mb-2">
                  {p.label}
                </div>
                <p className="text-body text-ivory/75 leading-relaxed">{p.meaning}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={480} className="mt-10">
          <Button href={landing.pilares.link.href} variant="link">
            {landing.pilares.link.label}
          </Button>
        </Reveal>
      </SectionWrapper>

      {/* ═══════════════════════ 04 · EL CICLO ═══════════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{landing.ciclo.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">{landing.ciclo.headline}</h2>
        </Reveal>

        <Reveal delay={160} className="mt-12">
          <CycleSection steps={landing.ciclo.steps} helper={landing.ciclo.helper} />
        </Reveal>

        <Reveal delay={500} className="mt-10">
          <Button href={landing.ciclo.link.href} variant="link">
            {landing.ciclo.link.label}
          </Button>
        </Reveal>
      </SectionWrapper>

      {/* ═══════════════════════ 05 · DONDE ACTUAMOS ═══════════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{landing.impacto.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[820px]">
            {landing.impacto.headline}
          </h2>
        </Reveal>

        <Reveal delay={200} className="mt-10">
          <div className="p-7 md:p-9 rounded-card bg-surface border border-gold/20 relative overflow-hidden max-w-[760px]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />
            <div className="flex items-baseline gap-4 mb-5">
              <span className="text-caption uppercase tracking-[0.22em] text-gold">
                {landing.impacto.sector.label}
              </span>
              <span className="h-px flex-1 bg-border-soft" />
              <span className="font-mono text-caption uppercase tracking-[0.18em] text-ivory/55">
                {landing.impacto.sector.name}
              </span>
            </div>
            <div className="text-h2 font-bold text-ivory mb-1">{landing.impacto.sector.brandName}</div>
            <div className="text-caption uppercase tracking-[0.14em] text-ivory/55 mb-5">
              {landing.impacto.sector.brandTagline}
            </div>
            <p className="text-body text-ivory/85 mb-6 leading-relaxed">
              {landing.impacto.sector.pitch}
            </p>
            <Button href={landing.impacto.sector.cta.href} variant="link">
              {landing.impacto.sector.cta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={340} className="mt-8">
          <Button href={landing.impacto.link.href} variant="link">
            {landing.impacto.link.label}
          </Button>
        </Reveal>
      </SectionWrapper>

      {/* ═══════════════════════ 06 · CTA FINAL ═══════════════════════ */}
      <SectionWrapper tone="dark" spacing="xl" className="border-t border-border-soft">
        <div className="max-w-[820px]">
          <Reveal><Badge tone="gold">{landing.cta.eyebrow}</Badge></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h1 text-ivory font-bold">{landing.cta.headline}</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-body-l text-ivory/75 max-w-[680px]">{landing.cta.subtitle}</p>
          </Reveal>
          <Reveal delay={240} className="mt-10">
            <Button href={landing.cta.ctaPrimary.href} variant="primary">
              {landing.cta.ctaPrimary.label}
            </Button>
          </Reveal>
          <Reveal delay={340} className="mt-14">
            <p className="font-serif italic text-h3 text-gold-soft border-l-2 border-gold pl-5 max-w-[680px]">
              {landing.cta.signature}
            </p>
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
}
