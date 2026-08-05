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
          sola pantalla, sin haber hecho scroll. */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal>
          <div className="border-b border-border pb-3.5 text-caption uppercase tracking-[0.26em] text-ivory/35">
            {capacidades.sumario.eyebrow}
          </div>
        </Reveal>
        <div className="mt-10 border-t border-border">
          {C.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <Link
                href={`#${c.id}`}
                className="group grid grid-cols-[46px_1fr] items-baseline gap-x-6 gap-y-1 border-b border-border py-6 transition-colors hover:bg-gold/[0.03] md:grid-cols-[60px_1fr_340px]"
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

      {/* ═══ LAS CINCO CAPACIDADES ═══
          Composición unificada (2026-08-05): todas adoptan la lectura centrada,
          limpia y equilibrada de la que era la capacidad 03 — la que el cliente
          aprobó. Cornisa centrada, numeral grande EN ORO VISIBLE en el margen,
          lema Inter, cuerpo y figura centrados. La diferenciación ya no vive en
          layouts distintos (leían como bloques pegados), sino en el numeral y en
          el diagrama propio de cada capacidad. Así la sección se siente integrada. */}
      {C.map((c, i) => (
        <SectionWrapper
          key={c.id}
          id={c.id}
          tone="dark"
          spacing="xl"
          className="relative overflow-hidden border-t border-border-soft scroll-mt-24"
        >
          <div className="relative text-center">
            {/* Numeral grande en oro, en el margen derecho. Visible, no filigrana. */}
            <div aria-hidden="true" className="pointer-events-none absolute right-0 top-14 hidden select-none md:block">
              <Folio n={c.n} className="text-[clamp(120px,15vw,190px)]" />
            </div>

            <Reveal>
              <Cornisa n={c.n} tecnico={c.tecnico} centrado />
            </Reveal>
            <div className="mx-auto max-w-[680px]">
              <Reveal delay={80} className="mt-11">
                <Lema className="text-h2 font-bold">{c.lema}</Lema>
                <Tecnico>{c.tecnico}</Tecnico>
              </Reveal>
              <Reveal delay={160}>
                <Cuerpo parrafos={c.cuerpo} />
              </Reveal>
              <Reveal delay={220}>
                <ComoLoHacemos />
                <p className="text-small leading-[2] text-ivory/70">{c.items.join(" · ")}</p>
              </Reveal>
              <Reveal delay={300}>
                <Figura region={i} pie={c.figura} className="mx-auto mt-12 w-[250px] text-left" />
              </Reveal>
            </div>
          </div>
        </SectionWrapper>
      ))}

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
