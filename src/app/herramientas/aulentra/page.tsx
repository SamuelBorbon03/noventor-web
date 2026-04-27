import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { AulentraMockupDocente } from "@/components/herramientas/AulentraMockupDocente";
import { AulentraMockupAdmin } from "@/components/herramientas/AulentraMockupAdmin";
import { AulentraMockupEstudiante } from "@/components/herramientas/AulentraMockupEstudiante";
import { AulentraMockupFormador } from "@/components/herramientas/AulentraMockupFormador";

const AULENTRA_URL = process.env.NEXT_PUBLIC_AULENTRA_URL ?? "http://localhost:3001";

export default function AulentraPage() {
  return (
    <>
      {/* HERO */}
      <SectionWrapper tone="dark" spacing="xl">
        <div className="max-w-[760px]">
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <Badge tone="gold">Herramienta activa</Badge>
              <span className="text-caption uppercase tracking-[0.18em] text-ivory/40">·</span>
              <span className="text-caption uppercase tracking-[0.18em] text-ivory/50">Educación</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-display text-ivory font-bold">Aulentra</h1>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-3 h-[3px] w-24 bg-gradient-to-r from-[#4F46E5] via-[#3B82F6] to-[#06B6D4] rounded-full" />
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 text-body-l text-ivory/70 leading-relaxed">
              La plataforma educativa que crece con tu institución. Diseñada para instituciones que
              gestionan cientos de estudiantes y para formadores particulares que trabajan de forma autónoma.
              Un solo sistema. Dos experiencias distintas.
            </p>
          </Reveal>
          <Reveal delay={280} className="mt-10 flex flex-wrap gap-4">
            <Button href={AULENTRA_URL} variant="primary">
              Ir a Aulentra
            </Button>
            <Button href="/contacto" variant="secondary">
              Solicitar información
            </Button>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* MOCKUP 1 — Vista docente */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <Reveal>
            <div>
              <Badge tone="neutral">Para docentes</Badge>
              <h2 className="mt-5 text-h1 text-ivory font-bold">La clase, en tiempo real.</h2>
              <p className="mt-5 text-body text-ivory/65 leading-relaxed">
                El docente ve a cada estudiante, el progreso de la clase y las tareas pendientes
                desde una sola pantalla. Sin cambiar de aplicación. Sin perder el hilo.
              </p>
              <ul className="mt-6 space-y-2">
                {["Lista de asistencia en vivo", "Progreso por diapositiva / contenido", "Estado de tareas por estudiante", "Chat y comunicaciones de sesión"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-small text-ivory/60">
                    <span className="text-[#4F46E5]">—</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <AulentraMockupDocente />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* MOCKUP 2 — Dashboard admin */}
      <SectionWrapper tone="elevated" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <Reveal delay={120} className="order-2 lg:order-1">
            <AulentraMockupAdmin />
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <div>
              <Badge tone="gold">Para administradores</Badge>
              <h2 className="mt-5 text-h1 text-ivory font-bold">La institución, de un vistazo.</h2>
              <p className="mt-5 text-body text-ivory/65 leading-relaxed">
                El administrador tiene visibilidad completa: estudiantes, docentes, asistencia, promedios
                y el estado de cada grupo. Toda la gestión desde un panel unificado.
              </p>
              <ul className="mt-6 space-y-2">
                {["KPIs institucionales en tiempo real", "Gráficos de asistencia semanal", "Gestión de grupos y docentes", "Alertas automáticas por umbrales"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-small text-ivory/60">
                    <span className="text-[#06B6D4]">—</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* MOCKUP 3 — Estudiante */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <Reveal>
            <div>
              <Badge tone="neutral">Para estudiantes</Badge>
              <h2 className="mt-5 text-h1 text-ivory font-bold">Su progreso, siempre visible.</h2>
              <p className="mt-5 text-body text-ivory/65 leading-relaxed">
                El estudiante sabe exactamente cómo va en cada asignatura, qué tiene pendiente y
                cuándo es su próxima evaluación. Sin sorpresas. Sin desinformación.
              </p>
              <ul className="mt-6 space-y-2">
                {["Progreso por asignatura", "Lista de tareas con estados", "Alertas de evaluaciones próximas", "Promedio actualizado en tiempo real"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-small text-ivory/60">
                    <span className="text-[#3B82F6]">—</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <AulentraMockupEstudiante />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* MOCKUP 4 — Formador */}
      <SectionWrapper tone="elevated" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <Reveal delay={120} className="order-2 lg:order-1">
            <AulentraMockupFormador />
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <div>
              <Badge tone="gold">Para formadores independientes</Badge>
              <h2 className="mt-5 text-h1 text-ivory font-bold">Tu negocio, organizado.</h2>
              <p className="mt-5 text-body text-ivory/65 leading-relaxed">
                El formador particular tiene su agenda, sus alumnos y sus ingresos en un solo lugar.
                Enfocado en enseñar, no en administrar.
              </p>
              <ul className="mt-6 space-y-2">
                {["Agenda de clases del día", "Estado de pago de cada alumno", "Ingresos del mes con tendencia", "Alertas de renovaciones pendientes"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-small text-ivory/60">
                    <span className="text-[#8B5CF6]">—</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper tone="dark" spacing="xl" className="border-t border-border-soft">
        <div className="max-w-[620px]">
          <Reveal><Badge tone="gold">¿Listo para empezar?</Badge></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h1 text-ivory font-bold">
              Aulentra está disponible ahora.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-body-l text-ivory/65 leading-relaxed">
              Tu institución o tu actividad como formador merece una plataforma a la altura.
              Ingresa a Aulentra o contacta con nosotros para saber más.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
            <Button href={AULENTRA_URL} variant="primary">Ir a Aulentra</Button>
            <Button href="/contacto" variant="secondary">Hablar con nosotros</Button>
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
}
