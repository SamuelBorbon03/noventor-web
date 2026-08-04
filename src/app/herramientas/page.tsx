import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { herramientas } from "@/content/herramientas";

const AULENTRA_URL = process.env.NEXT_PUBLIC_AULENTRA_URL ?? "http://localhost:3001";

export default function HerramientasPage() {
  return (
    <>
      {/* HERO */}
      <SectionWrapper tone="dark" spacing="lg">
        <Reveal><Badge tone="gold">Herramientas</Badge></Reveal>
        <Reveal delay={80}>
          <h1 className="mt-6 text-display text-ivory font-bold max-w-[720px]">
            Un ecosistema. Múltiples industrias.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-body-l text-ivory/70 max-w-[640px] leading-relaxed">
            Cada herramienta de Noventor nace de una investigación profunda sobre una problemática real.
            No construimos software por construirlo. Construimos soluciones porque los problemas lo exigen.
          </p>
        </Reveal>
      </SectionWrapper>

      {/* MODELO Noventor → Marca (migrado desde /soluciones · Sprint A) */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{herramientas.modeloMarca.eyebrow}</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[780px]">
            {herramientas.modeloMarca.headline}
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-body-l text-ivory/70 max-w-[680px] leading-relaxed">
            {herramientas.modeloMarca.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid md:grid-cols-5 gap-4 md:gap-3">
          {herramientas.modeloMarca.pasos.map((paso, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="pt-4 border-t border-gold/40">
                <div className="font-mono text-caption text-gold tracking-wider mb-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-small text-ivory leading-relaxed">{paso}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* AULENTRA — herramienta activa */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-caption uppercase tracking-[0.18em] text-ivory/50">Sector activo</span>
                <span className="h-px flex-1 bg-border-soft max-w-[40px]" />
                <span className="text-caption uppercase tracking-[0.18em] text-gold font-medium">Educación</span>
                <span className="text-[10px] font-semibold px-2.5 py-1 rounded-pill bg-gold/10 text-gold border border-gold/20">
                  Activo
                </span>
              </div>
              <h2 className="text-h1 font-bold text-ivory mb-4">Aulentra</h2>
              <p className="text-body-l text-ivory/70 leading-relaxed mb-3">
                La plataforma educativa que crece con tu institución. Gestión académica, seguimiento
                de progreso, comunicación y analítica para instituciones educativas y formadores independientes.
              </p>
              <p className="text-body text-ivory/55 leading-relaxed mb-8">
                La transformación educativa no se impone: se elige. Aulentra te acompaña
                en la gestión, el desarrollo y la evolución — institucional y profesional.
              </p>

              <div className="space-y-5 mb-8">
                {[
                  {
                    title: "Gestión académica integral",
                    description: "Toda la operación académica funcionando con la coherencia de un solo sistema.",
                  },
                  {
                    title: "Seguimiento personalizado del aprendizaje",
                    description: "El recorrido formativo observable en su totalidad.",
                  },
                  {
                    title: "Comunicación como eje de gestión",
                    description: "La comunicación integrada al flujo académico.",
                  },
                  {
                    title: "Inteligencia académica accionable",
                    description: "Lectura precisa del presente académico y anticipación de lo que viene.",
                  },
                  {
                    title: "Experiencia diferenciada por rol",
                    description: "Una interfaz distinta para cada responsabilidad.",
                  },
                  {
                    title: "Infraestructura multi-institución",
                    description: "Un entorno propio para cada cliente, con su identidad, sus reglas y su autonomía.",
                  },
                ].map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <span className="text-gold mt-1 flex-shrink-0 leading-none">✓</span>
                    <div>
                      <div className="text-body text-ivory font-semibold leading-snug">{f.title}</div>
                      <div className="text-small text-ivory/55 leading-relaxed mt-1">{f.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button href={AULENTRA_URL} variant="primary">
                  Conocer Aulentra
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Visual Aulentra */}
          <Reveal delay={120}>
            {/*
              Lockup horizontal — symbol con fondo transparente real (procesado por
              PowerShell con alpha interpolado). Wordmark tipografiado con el gradiente
              indigo→cyan del brand kit.
            */}
            <div className="mb-10 flex flex-col items-center text-center">
              <Image
                src="/brand/aulentra_symbol_transparent.png"
                alt=""
                width={360}
                height={360}
                className="w-[180px] h-[180px] md:w-[208px] md:h-[208px] object-contain"
                priority={false}
              />
              <div
                className="-mt-2 text-[28px] sm:text-[36px] md:text-[48px] font-bold tracking-[0.14em] md:tracking-[0.18em] bg-clip-text text-transparent leading-none"
                style={{
                  backgroundImage: "linear-gradient(90deg,#A5B4FC 0%,#93C5FD 50%,#67E8F9 100%)",
                }}
              >
                AULENTRA
              </div>
              <div className="mt-3 text-[11px] sm:text-[12px] md:text-[13px] uppercase tracking-[0.2em] md:tracking-[0.32em] text-ivory/45">
                Sistema operativo académico
              </div>
            </div>

            <div className="rounded-card border border-gold/15 bg-surface-elevated p-6">
              <div className="h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#3B82F6] to-[#06B6D4] rounded-full mb-5" />
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "🏫", label: "Instituciones",    value: "Instituciones edu." },
                  { icon: "👨‍🏫", label: "Formadores",       value: "Independientes" },
                  { icon: "👥", label: "Roles",             value: "Admin · Doc · Est." },
                  { icon: "📊", label: "Analítica",         value: "Reportes en tiempo real" },
                  { icon: "🔐", label: "Acceso",            value: "Subdominio propio" },
                  { icon: "🌍", label: "Alcance",           value: "Multisede · Multipaís" },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg p-3" style={{ background: "rgba(79,70,229,0.06)", border: "1px solid rgba(79,70,229,0.1)" }}>
                    <div className="text-lg mb-1">{item.icon}</div>
                    <div className="text-caption uppercase tracking-wide text-ivory/40 mb-0.5">{item.label}</div>
                    <div className="text-small font-medium text-ivory/75">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* PRÓXIMAMENTE */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">En investigación</Badge></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[580px]">
            El ecosistema sigue creciendo.
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-body-l text-ivory/60 max-w-[560px] leading-relaxed">
            Noventor está en constante investigación de nuevas problemáticas. Cuando la investigación
            justifique una nueva herramienta, la encontrarás aquí.
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="rounded-card border border-border-soft bg-surface p-6 opacity-60">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-border-soft flex items-center justify-center">
                    <span className="text-ivory/30 text-h3">·</span>
                  </div>
                  <div>
                    <div className="text-small font-semibold text-ivory/40">En investigación</div>
                    <div className="text-caption text-ivory/25">Sector por confirmar</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 rounded-pill bg-surface-hover w-3/4" />
                  <div className="h-2 rounded-pill bg-surface-hover w-1/2" />
                  <div className="h-2 rounded-pill bg-surface-hover w-2/3" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
