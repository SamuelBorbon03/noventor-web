import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { NoventorIsotipo } from "@/components/ui/NoventorIsotipo";
import { EcosystemVisual } from "@/components/home/EcosystemVisual";
import { landing } from "@/content/landing";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* ══════════════════ 01 · HERO ══════════════════ */}
      <SectionWrapper id="hero" tone="dark" spacing="xl">
        <div className="grid lg:grid-cols-[1fr_500px] gap-12 xl:gap-20 lg:items-center">

          {/* Izquierda · copy */}
          <div className="max-w-[660px]">
            <Reveal>
              <Badge tone="gold" className="mb-8">{landing.hero.eyebrow}</Badge>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-display text-ivory">{landing.hero.headline}</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-body-l text-ivory/70 leading-relaxed">
                {landing.hero.subtitle}
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
              <Button href={landing.hero.ctaPrimary.href} variant="primary">
                {landing.hero.ctaPrimary.label}
              </Button>
              <Button href={landing.hero.ctaSecondary.href} variant="secondary">
                {landing.hero.ctaSecondary.label}
              </Button>
            </Reveal>
            <Reveal delay={340} className="mt-10 h-px w-20 bg-gold-gradient" />
            <Reveal delay={420} className="mt-8">
              <p className="text-caption uppercase tracking-[0.22em] text-ivory/40">
                Hoy en educación · Mañana en cada sector
              </p>
            </Reveal>
          </div>

          {/* Derecha · visual ecosistema (con tagline contextual) */}
          <Reveal delay={200} className="hidden lg:block">
            <div className="mb-5 text-caption uppercase tracking-[0.22em] text-ivory/45 text-center">
              {landing.hero.ecosystemTagline}
            </div>
            <EcosystemVisual />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ══════════════════ 02 · HERRAMIENTAS ══════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{landing.herramientas.eyebrow}</Badge></Reveal>
        <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <Reveal delay={80}>
            <h2 className="text-h1 text-ivory font-bold max-w-[540px]">
              {landing.herramientas.headline}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <Button href={landing.herramientas.link.href} variant="link">
              {landing.herramientas.link.label}
            </Button>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <p className="mt-4 text-body text-ivory/60 max-w-[580px]">
            {landing.herramientas.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {landing.herramientas.tools.map((tool, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className={`h-full rounded-card border overflow-hidden flex flex-col transition-shadow duration-300 ${
                tool.status === "active"
                  ? "border-gold/25 bg-surface-elevated hover:shadow-lifted"
                  : "border-border-soft bg-surface opacity-55"
              }`}>
                {tool.status === "active"
                  ? <div className="h-[2px] bg-gold-gradient" />
                  : <div className="h-[2px] bg-border-strong" />
                }
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-caption uppercase tracking-[0.18em] font-medium ${
                      tool.status === "active" ? "text-gold/80" : "text-ivory/35"
                    }`}>
                      {tool.sector}
                    </span>
                    {tool.status === "active" && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-pill bg-gold/10 text-gold border border-gold/20">
                        Activo
                      </span>
                    )}
                  </div>
                  <div className={`text-h3 font-bold mb-2 ${
                    tool.status === "active" ? "text-ivory" : "text-ivory/40"
                  }`}>
                    {tool.name}
                  </div>
                  <p className={`text-small leading-relaxed mb-5 flex-1 ${
                    tool.status === "active" ? "text-ivory/70" : "text-ivory/35"
                  }`}>
                    {tool.description}
                  </p>
                  {tool.cta && tool.href && (
                    <Button href={tool.href} variant="link" className="!text-small w-fit">
                      {tool.cta}
                    </Button>
                  )}
                  {tool.status === "soon" && (
                    <span className="text-small text-ivory/30 italic">En investigación</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ══════════════════ 02-bis · PUENTE A CAPACIDADES ══════════════════
          Va justo aquí a propósito: el bloque anterior termina en dos tarjetas
          «En investigación», que era el único punto del sitio donde un visitante
          de un sector sin herramienta se quedaba sin acción posible. Este puente
          convierte ese punto muerto en la entrada a /capacidades. Sin tarjetas,
          máximo una pantalla. */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-[680px]">
            <Reveal><Badge tone="neutral">{landing.capacidades.eyebrow}</Badge></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-h1 font-bold text-ivory">{landing.capacidades.headline}</h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-body-l leading-relaxed text-ivory/70">{landing.capacidades.body}</p>
            </Reveal>
            <Reveal delay={220} className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {landing.capacidades.verbos.map((v) => (
                <span key={v} className="text-caption uppercase tracking-[0.22em] text-gold/70">{v}</span>
              ))}
            </Reveal>
          </div>
          <Reveal delay={280}>
            <Button href={landing.capacidades.link.href} variant="link">
              {landing.capacidades.link.label}
            </Button>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ══════════════════ 03 · POR QUÉ NOVENTOR ══════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="gold">{landing.porQue.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[680px]">
            {landing.porQue.headline}
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {landing.porQue.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <div className="pt-5 border-t border-gold/30">
                <PorQueIcon type={item.icon} />
                <div className="mt-4 text-h3 font-bold text-ivory mb-3">{item.title}</div>
                <p className="text-body text-ivory/65 leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ══════════════════ 04 · SOBRE NOSOTROS (snippet) ══════════════════ */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-center">
          <Reveal>
            <div>
              <Badge tone="neutral">{landing.nosotros.eyebrow}</Badge>
              <h2 className="mt-6 font-serif font-semibold text-[clamp(28px,3.4vw,40px)] leading-[1.14] tracking-[-0.01em] text-ivory">{landing.nosotros.headline}</h2>
              <p className="mt-6 text-body-l text-ivory/70 leading-relaxed">{landing.nosotros.body}</p>
              <div className="mt-8">
                <Button href={landing.nosotros.link.href} variant="link">
                  {landing.nosotros.link.label}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative rounded-card border border-gold/20 bg-surface-elevated/40 overflow-hidden p-10 flex flex-col items-center text-center justify-center min-h-[360px]">
              <div className="absolute -top-20 -right-16 w-60 h-60 rounded-full bg-gold/[0.05] blur-3xl pointer-events-none" />
              <div className="relative w-[72px] h-[72px] rounded-2xl bg-obsidian border border-gold/25 flex items-center justify-center shadow-[0_0_40px_rgba(216,194,156,0.16)] mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/noventor_isotipo_transparent.png" alt="Noventor" className="w-10 h-10 object-contain" />
              </div>
              <p className="relative font-serif text-[21px] text-ivory leading-snug max-w-[300px]">
                Transformamos problemáticas reales en{" "}
                <span className="bg-gold-gradient bg-clip-text text-transparent">soluciones de alto impacto.</span>
              </p>
              <div className="relative mt-6 pt-5 border-t border-border-soft/60 w-full max-w-[240px]">
                <div className="text-caption uppercase tracking-[0.26em] text-ivory/45">Holding tecnológico</div>
                <div className="mt-1 text-caption text-ivory/35">Bogotá, Colombia</div>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ══════════════════ 05 · CTA FINAL ══════════════════ */}
      <SectionWrapper tone="dark" spacing="xl" className="border-t border-border-soft">
        <div className="grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="max-w-[660px]">
            <Reveal><Badge tone="gold">{landing.cta.eyebrow}</Badge></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-h1 text-ivory font-bold leading-[1.15]">
                {landing.cta.headlineLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-h3 font-semibold text-ivory">{landing.cta.emphasis}</p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-5 text-body text-ivory/65 leading-relaxed max-w-[560px]">
                {landing.cta.subtitle}
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-wrap gap-4">
              <Button href={landing.cta.tool.cta.href} variant="primary">
                {landing.cta.tool.cta.label}
              </Button>
              <Button href={landing.cta.secondary.href} variant="secondary">
                {landing.cta.secondary.label}
              </Button>
            </Reveal>
          </div>

          {/* Card Aulentra destacada */}
          <Reveal delay={200} className="hidden md:block">
            <div className="w-[260px] rounded-card border border-gold/25 bg-surface-elevated overflow-hidden shadow-lifted">
              <div className="h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#3B82F6] to-[#06B6D4]" />
              <div className="p-6">
                <div className="text-caption uppercase tracking-[0.18em] text-gold/70 mb-1">
                  {landing.cta.tool.status}
                </div>
                <div className="text-h2 font-bold text-ivory mb-1">{landing.cta.tool.name}</div>
                <div className="text-small text-ivory/55 mb-5">{landing.cta.tool.tagline}</div>
                <div className="space-y-2">
                  {["Instituciones educativas", "Formadores independientes", "Gestión académica"].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-small text-ivory/65">
                      <span className="text-gold text-[10px]">✓</span> {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
}

function PorQueIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    integration: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold">
        <circle cx="7" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="21" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="21" cy="21" r="3" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="13" x2="18" y2="9" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="10" y1="15" x2="18" y2="19" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      </svg>
    ),
    support: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold">
        <circle cx="14" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 22c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    scale: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-gold">
        <polyline points="5,21 11,14 16,17 23,7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="18,7 23,7 23,12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  };
  return <div>{icons[type] ?? null}</div>;
}
