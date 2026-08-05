import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Lamina, Recorte } from "@/components/capacidades/Lamina";
import { capacidades } from "@/content/capacidades";

export const metadata: Metadata = {
  title: "Capacidades — Noventor",
  description:
    "Cómo trabaja Noventor dentro de una organización: consultoría estratégica, soluciones digitales, inteligencia artificial, datos y formación. Un mismo sistema, cinco capacidades.",
  alternates: { canonical: "/capacidades" },
};

const C = capacidades.items;

/* ────────────────────────────────────────────────────────────────
   LA FIRMA — seis invariantes que se repiten en los cinco bloques y
   son las que hacen que todo pertenezca al mismo documento.
   Si se rompe una, los cinco movimientos dejan de leerse como uno.
   ──────────────────────────────────────────────────────────────── */

function Cornisa({ n, tecnico, centrado = false }: { n: string; tecnico: string; centrado?: boolean }) {
  return (
    <div
      className={`border-b border-border pb-3.5 text-caption uppercase tracking-[0.26em] text-ivory/35 ${
        centrado ? "text-center" : ""
      }`}
    >
      Capacidades · {n} · {tecnico}
    </div>
  );
}

/** El folio: numeral en degradado oro. Mismo tratamiento que el 404. */
function Folio({ n, className }: { n: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-gold-gradient bg-clip-text font-mono font-extralight leading-[0.8] tracking-[-0.02em] text-transparent ${className ?? ""}`}
    >
      {n}
    </div>
  );
}

/**
 * Lema por encima, nombre técnico debajo y más pequeño. NUNCA al revés:
 * invertir esta jerarquía convierte la página en el catálogo de servicios
 * que la sección existe para no ser.
 *
 * Tipografía Inter (2026-08-05): el sitio usa Inter para todos sus títulos.
 * Alinear /capacidades con esa voz elimina la sensación de sección "pegada"
 * y refuerza que pertenece al mismo sitio.
 */
function Lema({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`leading-[1.15] tracking-[-0.01em] text-ivory ${className ?? ""}`}>{children}</h2>;
}

function Tecnico({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-caption font-medium uppercase tracking-[0.22em] text-ivory/45">{children}</p>;
}

function Cuerpo({ parrafos }: { parrafos: readonly string[] }) {
  return (
    <div>
      {parrafos.map((p) => (
        <p key={p} className="mt-6 text-body leading-[1.75] text-ivory/[0.78]">
          {p}
        </p>
      ))}
    </div>
  );
}

function ComoLoHacemos() {
  return (
    <p className="mb-4 mt-9 text-caption font-medium uppercase tracking-[0.22em] text-gold">¿Cómo lo hacemos?</p>
  );
}

function Figura({ region, pie, className }: { region: number; pie: string; className?: string }) {
  return (
    <div className={className}>
      <Recorte region={region} />
      <p className="mt-3.5 border-t border-border-soft pt-2.5 text-caption tracking-[0.04em] text-ivory/40">{pie}</p>
    </div>
  );
}

export default function CapacidadesPage() {
  return (
    <>
      {/* ═══ PORTADA ═══ Su fuerza está en no diferenciarse: es la prueba de
          que el documento pertenece al sitio. */}
      <SectionWrapper tone="dark" spacing="xl">
        <Reveal>
          <Badge tone="gold">{capacidades.hero.eyebrow}</Badge>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-6 max-w-[820px] text-h1 font-bold text-ivory">{capacidades.hero.headline}</h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-[680px] text-body-l leading-relaxed text-ivory/75">{capacidades.hero.subtitle}</p>
        </Reveal>
        <Reveal delay={240} className="mt-12 h-px w-28 bg-gold-gradient" />
        <Reveal delay={300} className="mt-7">
          <p className="text-caption uppercase tracking-[0.28em] text-ivory/35">{capacidades.hero.registro}</p>
        </Reveal>
      </SectionWrapper>

      {/* ═══ SUMARIO ═══ Aquí un directivo obtiene la respuesta completa en una
          sola pantalla, sin haber hecho scroll.
          Las líneas divisorias sangran más allá del texto (−mx/px) para que no
          terminen justo donde acaban las letras — evita el efecto de margen
          apretado. `overflow-hidden` recorta el sangrado. */}
      <SectionWrapper tone="dark" spacing="lg" className="overflow-hidden border-t border-border-soft">
        <Reveal>
          <div className="border-b border-border pb-3.5 text-caption uppercase tracking-[0.26em] text-ivory/35">
            {capacidades.sumario.eyebrow}
          </div>
        </Reveal>
        <div className="mt-10">
          {C.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <Link
                href={`#${c.id}`}
                className="group -mx-6 grid grid-cols-[46px_1fr] items-baseline gap-x-6 gap-y-1 border-t border-border px-6 py-6 transition-colors hover:bg-gold/[0.03] md:grid-cols-[60px_1fr_340px] md:-mx-10 md:px-10 lg:-mx-16 lg:px-16"
              >
                <Folio n={c.n} className="text-small" />
                <span className="text-h3 font-semibold leading-tight text-ivory transition-colors group-hover:text-white">
                  {c.lema}
                </span>
                <span className="col-span-2 text-caption uppercase tracking-[0.2em] text-ivory/40 md:col-span-1 md:text-right">
                  {c.tecnico}
                </span>
              </Link>
            </Reveal>
          ))}
          <div className="-mx-6 border-t border-border md:-mx-10 lg:-mx-16" />
        </div>
      </SectionWrapper>

      {/* ═══ LÁMINA ═══ El sistema completo de un vistazo. La leyenda es lo que
          separa un plano de una ilustración: declara que cada trazo significa algo. */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal>
          <div className="mb-11 border-b border-border pb-3.5 text-caption uppercase tracking-[0.26em] text-ivory/35">
            {capacidades.lamina.eyebrow}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <Lamina pies={C} alt={capacidades.lamina.alt} />
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-11 grid gap-x-11 gap-y-6 border-t border-border-soft pt-7 md:grid-cols-2">
            {capacidades.lamina.leyenda.map((l) => (
              <div key={l.titulo}>
                <h3 className="text-small font-medium text-ivory">{l.titulo}</h3>
                <p className="mt-1.5 text-small leading-relaxed text-ivory/55">{l.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </SectionWrapper>

      {/* ═══ 01 · COMPRENDER ═══ toma la composición centrada de la 03 (a
          petición del cliente): cornisa centrada, numeral grande en oro visible
          en el margen, cuerpo y figura centrados. Idéntica a la 03. */}
      <SectionWrapper id={C[0].id} tone="dark" spacing="xl" className="relative overflow-hidden border-t border-border-soft scroll-mt-24">
        <div className="relative text-center">
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-14 hidden select-none md:block">
            <Folio n={C[0].n} className="text-[clamp(120px,15vw,190px)]" />
          </div>
          <Reveal>
            <Cornisa n={C[0].n} tecnico={C[0].tecnico} centrado />
          </Reveal>
          <div className="mx-auto max-w-[680px]">
            <Reveal delay={80} className="mt-11">
              <Lema className="text-h2 font-semibold">{C[0].lema}</Lema>
              <Tecnico>{C[0].tecnico}</Tecnico>
            </Reveal>
            <Reveal delay={160}>
              <Cuerpo parrafos={C[0].cuerpo} />
            </Reveal>
            <Reveal delay={220}>
              <ComoLoHacemos />
              <p className="text-small leading-[2] text-ivory/70">{C[0].items.join(" · ")}</p>
            </Reveal>
            <Reveal delay={300}>
              <Figura region={0} pie={C[0].figura} className="mx-auto mt-12 w-[250px] text-left" />
            </Reveal>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══ 02 · DISEÑAR ═══ medida estrecha · sangrado 360px · índice numerado */}
      <SectionWrapper id={C[1].id} tone="dark" spacing="xl" className="border-t border-border-soft scroll-mt-24">
        <div className="grid md:grid-cols-[360px_1fr]">
          <Reveal delay={200} className="hidden md:block md:pt-32">
            <Figura region={1} pie={C[1].figura} className="w-[200px]" />
          </Reveal>
          <div className="max-w-[580px]">
            <Reveal>
              <Cornisa n={C[1].n} tecnico={C[1].tecnico} />
            </Reveal>
            <Reveal delay={80} className="mt-11">
              <Folio n={C[1].n} className="mb-4 text-[88px]" />
              <Lema className="text-h2 font-semibold">{C[1].lema}</Lema>
              <Tecnico>{C[1].tecnico}</Tecnico>
            </Reveal>
            <Reveal delay={160}>
              <Cuerpo parrafos={C[1].cuerpo} />
            </Reveal>
            <Reveal delay={220}>
              <ComoLoHacemos />
              <div>
                {C[1].items.map((it, i) => (
                  <div
                    key={it}
                    className={`grid grid-cols-[36px_1fr] gap-3.5 border-t border-border-soft py-3 ${
                      i === C[1].items.length - 1 ? "border-b" : ""
                    }`}
                  >
                    <span className="font-mono text-caption text-gold/80">0{i + 1}</span>
                    <span className="text-small text-ivory/80">{it}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={280} className="mt-10 md:hidden">
              <Figura region={1} pie={C[1].figura} className="w-[200px]" />
            </Reveal>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══ 03 · AUTOMATIZAR ═══ simétrico · numeral grande EN ORO VISIBLE
          (antes filigrana al 4%, a petición del cliente) · lista centrada */}
      <SectionWrapper id={C[2].id} tone="dark" spacing="xl" className="relative overflow-hidden border-t border-border-soft scroll-mt-24">
        <div className="relative text-center">
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-14 hidden select-none md:block">
            <Folio n={C[2].n} className="text-[clamp(120px,15vw,190px)]" />
          </div>
          <Reveal>
            <Cornisa n={C[2].n} tecnico={C[2].tecnico} centrado />
          </Reveal>
          <div className="mx-auto max-w-[680px]">
            <Reveal delay={80} className="mt-11">
              <Lema className="text-h2 font-semibold">{C[2].lema}</Lema>
              <Tecnico>{C[2].tecnico}</Tecnico>
            </Reveal>
            <Reveal delay={160}>
              <Cuerpo parrafos={C[2].cuerpo} />
            </Reveal>
            <Reveal delay={220}>
              <ComoLoHacemos />
              <p className="text-small leading-[2] text-ivory/70">{C[2].items.join(" · ")}</p>
            </Reveal>
            <Reveal delay={300}>
              <Figura region={2} pie={C[2].figura} className="mx-auto mt-12 w-[250px] text-left" />
            </Reveal>
          </div>
        </div>
      </SectionWrapper>

      {/* ═══ 04 · CONECTAR ═══ lema h3 · sublista a dos columnas · convergente */}
      <SectionWrapper id={C[3].id} tone="dark" spacing="xl" className="border-t border-border-soft scroll-mt-24">
        <Reveal>
          <Cornisa n={C[3].n} tecnico={C[3].tecnico} />
        </Reveal>
        <div className="mt-11 grid items-start gap-14 lg:grid-cols-[1fr_320px]">
          <div>
            <Reveal delay={80}>
              <Folio n={C[3].n} className="mb-4 text-[64px]" />
              <Lema className="text-h3 font-semibold">{C[3].lema}</Lema>
              <Tecnico>{C[3].tecnico}</Tecnico>
            </Reveal>
            <Reveal delay={160} className="max-w-[600px]">
              <Cuerpo parrafos={C[3].cuerpo} />
            </Reveal>
            <Reveal delay={220}>
              <ComoLoHacemos />
              <div className="grid max-w-[620px] gap-x-12 gap-y-2.5 sm:grid-cols-2">
                {C[3].items.map((it) => (
                  <p key={it} className="text-small text-ivory/80">
                    <span className="text-gold">—</span> {it}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={280}>
            <Figura region={3} pie={C[3].figura} />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ═══ 05 · DESARROLLAR ═══ folio recortado por el borde superior · escalera */}
      <SectionWrapper id={C[4].id} tone="dark" spacing="xl" className="relative overflow-hidden border-t border-border-soft scroll-mt-24">
        <Folio n={C[4].n} className="pointer-events-none absolute -top-9 left-12 text-[120px]" />
        <div className="grid items-start gap-14 pt-16 lg:grid-cols-[1fr_240px]">
          <div className="max-w-[720px]">
            <Reveal>
              <Cornisa n={C[4].n} tecnico={C[4].tecnico} />
            </Reveal>
            <Reveal delay={80} className="mt-11">
              <Lema className="text-h1 font-bold">{C[4].lema}</Lema>
              <Tecnico>{C[4].tecnico}</Tecnico>
            </Reveal>
            <Reveal delay={160}>
              <Cuerpo parrafos={C[4].cuerpo} />
            </Reveal>
            <Reveal delay={220}>
              <ComoLoHacemos />
              <div>
                {C[4].items.map((it, i) => (
                  <p key={it} className="mt-2.5 text-small text-ivory/80" style={{ paddingLeft: `${i * 34}px` }}>
                    {it}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={280}>
            <Figura region={4} pie={C[4].figura} />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ═══ CIERRE ═══ El trazo abierto de la lámina entra por la izquierda,
          cruza por detrás del texto y sale por el borde derecho sin cerrarse.
          La página termina con la misma línea que dice «esto continúa sin nosotros». */}
      <section className="relative overflow-hidden border-t border-border-soft bg-obsidian py-24 md:py-32">
        <svg
          viewBox="0 0 1400 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-gold"
          fill="none"
          stroke="currentColor"
        >
          <g strokeWidth="1.4">
            <line x1="-20" y1="330" x2="150" y2="330" strokeOpacity=".07" />
            <line x1="150" y1="330" x2="150" y2="272" strokeOpacity=".08" />
            <line x1="150" y1="272" x2="420" y2="272" strokeOpacity=".08" />
            <line x1="420" y1="272" x2="420" y2="214" strokeOpacity=".09" />
            <line x1="420" y1="214" x2="760" y2="214" strokeOpacity=".09" />
            <line x1="760" y1="214" x2="760" y2="156" strokeOpacity=".11" />
            <line x1="760" y1="156" x2="1080" y2="156" strokeOpacity=".13" />
            <line x1="1080" y1="156" x2="1080" y2="98" strokeOpacity=".16" />
            <line x1="1080" y1="98" x2="1420" y2="98" strokeOpacity=".2" />
          </g>
        </svg>
        <Container className="relative">
          <div className="max-w-[720px]">
            <Reveal>
              <div className="border-b border-border pb-3.5 text-caption uppercase tracking-[0.26em] text-ivory/35">
                {capacidades.cierre.eyebrow}
              </div>
            </Reveal>
            <Reveal delay={80} className="mt-11">
              <Lema className="text-h2 font-semibold">{capacidades.cierre.headline}</Lema>
            </Reveal>
            <Reveal delay={160}>
              <Cuerpo parrafos={capacidades.cierre.cuerpo} />
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-9 text-body-l font-medium leading-relaxed text-ivory/85">
                {capacidades.cierre.remate}
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-9">
              <Button href={capacidades.cierre.cta.href} variant="primary">
                {capacidades.cierre.cta.label}
              </Button>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-5 text-small text-ivory/45">{capacidades.cierre.nota}</p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
