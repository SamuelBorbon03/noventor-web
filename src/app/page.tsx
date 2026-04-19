import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { landing } from "@/content/landing";

/**
 * Landing Noventor — Fase 5b.
 * Reorganización a 6 secciones (hero + 4 contenido + cierre fusionado visión/CTA).
 */
export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* ═══════════════════════ 01 · HERO ═══════════════════════ */}
        <SectionWrapper id="hero" tone="dark" spacing="xl">
          <div className="max-w-[820px]">
            <Reveal>
              <Badge tone="gold" className="mb-8">{landing.hero.eyebrow}</Badge>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-display text-ivory">{landing.hero.headline}</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-body-l text-ivory/75 max-w-[680px]">{landing.hero.subtitle}</p>
            </Reveal>
            <Reveal delay={240} className="mt-8 flex flex-wrap gap-4">
              <Button href={landing.hero.ctaPrimary.href} variant="primary">{landing.hero.ctaPrimary.label}</Button>
              <Button href={landing.hero.ctaSecondary.href} variant="secondary">{landing.hero.ctaSecondary.label}</Button>
            </Reveal>
            <Reveal delay={320} className="mt-10 h-px w-28 bg-gold-gradient" />
          </div>
        </SectionWrapper>

        {/* ═══════════════════════ 02 · DIAGNÓSTICO + ENFOQUE ═══════════════════════ */}
        <SectionWrapper id="enfoque" tone="dark" spacing="lg" className="border-t border-border-soft">
          <Reveal>
            <Badge tone="neutral">Diagnóstico · Enfoque</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[900px]">
              {landing.problema.headline}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-body-l text-ivory/70 max-w-[760px]">
              {landing.enfoque.headline}
            </p>
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Diagnóstico — 3 bloques */}
            <Reveal>
              <div className="text-caption uppercase tracking-[0.22em] text-gold mb-5">
                {landing.problema.eyebrow}
              </div>
              <div>
                {landing.problema.diagnostic.map((d, i) => (
                  <div
                    key={d.label}
                    className={`py-5 ${i === 0 ? "border-t" : ""} border-b border-border-soft`}
                  >
                    <div className="text-caption uppercase tracking-[0.18em] text-ivory/45 mb-2">
                      {d.label}
                    </div>
                    <ul className="space-y-1.5">
                      {d.items.map((it, j) => (
                        <li key={j} className="text-small text-ivory/80 leading-relaxed">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Enfoque — 3 pilares */}
            <Reveal delay={120}>
              <div className="text-caption uppercase tracking-[0.22em] text-gold mb-5">
                {landing.enfoque.eyebrow}
              </div>
              <div>
                {landing.enfoque.pillars.map((p, i) => (
                  <div
                    key={p.label}
                    className={`py-5 ${i === 0 ? "border-t" : ""} border-b border-border-soft`}
                  >
                    <div className="text-h3 font-bold bg-gold-gradient bg-clip-text text-transparent mb-2">
                      {p.label}
                    </div>
                    <p className="text-small text-ivory/75 leading-relaxed">{p.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={300} className="mt-10 max-w-[780px]">
            <p className="text-body text-ivory/55 italic">{landing.enfoque.closer}</p>
          </Reveal>
        </SectionWrapper>

        {/* ═══════════════════════ 03 · PROCESO ═══════════════════════ */}
        <SectionWrapper id="proceso" tone="dark" spacing="lg" className="border-t border-border-soft">
          <Reveal>
            <Badge tone="neutral">{landing.comoTrabaja.eyebrow}</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[900px]">
              {landing.comoTrabaja.headline}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-body-l text-ivory/75 max-w-[760px]">
              {landing.comoTrabaja.subtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {landing.comoTrabaja.steps.map((s, i) => (
              <Reveal key={s.n} delay={(i % 3) * 80}>
                <div className="pt-5 border-t border-gold/40">
                  <div className="font-mono text-5xl md:text-6xl text-ivory/15 font-extralight leading-none mb-3 tracking-tight">
                    {s.n}
                  </div>
                  <div className="text-h3 font-bold text-ivory mb-2">{s.title}</div>
                  <p className="text-small text-ivory/70 leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={500} className="mt-10 max-w-[780px]">
            <p className="text-body text-ivory/55 italic">{landing.comoTrabaja.closer}</p>
          </Reveal>
        </SectionWrapper>

        {/* ═══════════════════════ 04 · ÁREAS DE IMPACTO · AULENTRA ═══════════════════════ */}
        <SectionWrapper id="impacto" tone="dark" spacing="lg" className="border-t border-border-soft">
          <Reveal>
            <Badge tone="gold">{landing.areasDeImpacto.eyebrow}</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[900px]">
              {landing.areasDeImpacto.headline}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-body-l text-ivory/75 max-w-[760px]">
              {landing.areasDeImpacto.subtitle}
            </p>
          </Reveal>

          <Reveal delay={260} className="mt-10">
            <div className="p-7 md:p-9 rounded-card bg-surface border border-gold/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-caption uppercase tracking-[0.22em] text-gold">Sector activo</span>
                <span className="h-px flex-1 bg-border-soft" />
                <span className="text-h3 font-bold text-ivory">{landing.areasDeImpacto.sector.name}</span>
              </div>

              <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                <div>
                  <div className="text-caption uppercase tracking-[0.18em] text-ivory/50 mb-2">Problema</div>
                  <p className="text-small text-ivory/80 leading-relaxed">
                    {landing.areasDeImpacto.sector.problema}
                  </p>
                </div>
                <div>
                  <div className="text-caption uppercase tracking-[0.18em] text-ivory/50 mb-2">Investigación</div>
                  <p className="text-small text-ivory/80 leading-relaxed">
                    {landing.areasDeImpacto.sector.investigacion}
                  </p>
                </div>
                <div>
                  <div className="text-caption uppercase tracking-[0.18em] text-gold mb-2">Solución</div>
                  <p className="text-small text-ivory leading-relaxed">
                    {landing.areasDeImpacto.sector.solucion}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <Button href={landing.areasDeImpacto.sector.link.href} variant="link">
                  {landing.areasDeImpacto.sector.link.label}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={400} className="mt-8 max-w-[780px]">
            <p className="text-body text-ivory/55 italic">{landing.areasDeImpacto.closer}</p>
          </Reveal>
        </SectionWrapper>

        {/* ═══════════════════════ 05 · VALORES · lista fina ═══════════════════════ */}
        <SectionWrapper id="valores" tone="dark" spacing="lg" className="border-t border-border-soft">
          <Reveal>
            <Badge tone="neutral">{landing.valores.eyebrow}</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[900px]">
              {landing.valores.headline}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-body-l text-ivory/75 max-w-[760px]">
              {landing.valores.subtitle}
            </p>
          </Reveal>

          <div className="mt-10 border-t border-border-soft">
            {landing.valores.items.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 60}>
                <div className="grid grid-cols-[auto_1fr] md:grid-cols-[60px_260px_1fr] gap-x-6 gap-y-1.5 py-5 border-b border-border-soft items-baseline">
                  <div className="font-mono text-caption text-gold tracking-wider">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-body text-ivory font-semibold">{v.title}</div>
                  <p className="col-span-2 md:col-span-1 text-small text-ivory/70 leading-relaxed">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionWrapper>

        {/* ═══════════════════════ 06 · CIERRE · VISIÓN + CTA ═══════════════════════ */}
        <SectionWrapper id="contacto" tone="dark" spacing="xl" className="border-t border-border-soft">
          <div className="max-w-[900px]">
            {/* Visión */}
            <Reveal>
              <Badge tone="gold">{landing.vision.eyebrow}</Badge>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-h1 text-ivory font-bold">{landing.vision.headline}</h2>
            </Reveal>
            <Reveal delay={160} className="mt-6 max-w-[760px] space-y-3">
              {landing.vision.body.map((p, i) => (
                <p key={i} className="text-body-l text-ivory/75">{p}</p>
              ))}
            </Reveal>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {landing.vision.commitments.map((c, i) => (
                <Reveal key={c.title} delay={i * 100}>
                  <div className="pt-4 border-t-2 border-gold/40">
                    <div className="text-body text-ivory font-semibold mb-1">{c.title}</div>
                    <p className="text-small text-ivory/65 leading-relaxed">{c.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Hairline gold de transición */}
            <div className="my-12 h-px w-full bg-gold-gradient opacity-40" />

            {/* CTA */}
            <Reveal>
              <div className="text-caption uppercase tracking-[0.22em] text-gold mb-3">
                {landing.cta.eyebrow}
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="text-h1 text-ivory font-bold">{landing.cta.headline}</h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-body-l text-ivory/75 max-w-[720px]">{landing.cta.subtitle}</p>
            </Reveal>

            <Reveal delay={240} className="mt-8">
              <Button href={landing.cta.ctaPrimary.href} variant="primary">
                {landing.cta.ctaPrimary.label}
              </Button>
              <p className="mt-3 text-small text-ivory/55 max-w-[480px]">{landing.cta.support}</p>
            </Reveal>

            <Reveal delay={320} className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
              {landing.cta.channels.map((c) => {
                const href = "href" in c ? c.href : undefined;
                return (
                  <div key={c.label} className="flex items-baseline gap-2">
                    <span className="text-caption uppercase tracking-[0.18em] text-ivory/50">
                      {c.label}
                    </span>
                    {href ? (
                      <a href={href} className="text-small text-ivory hover:text-gold transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <span className="text-small text-ivory">{c.value}</span>
                    )}
                  </div>
                );
              })}
            </Reveal>

            <Reveal delay={420} className="mt-12">
              <p className="font-serif italic text-h3 text-gold-soft border-l-2 border-gold pl-5">
                {landing.cta.signature}
              </p>
            </Reveal>
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </>
  );
}
