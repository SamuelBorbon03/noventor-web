import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export default function ContactoPage() {
  return (
    <>
      <SectionWrapper tone="dark" spacing="xl">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 items-start">
          {/* Izquierda · copy */}
          <div>
            <Reveal><Badge tone="gold">Contacto</Badge></Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-display text-ivory font-bold max-w-[520px]">
                Hablemos.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-body-l text-ivory/70 leading-relaxed max-w-[480px]">
                Noventor no empieza con una propuesta comercial. Empieza por entender tu problema.
                Si tienes una problemática real que necesita solución, escríbenos.
              </p>
            </Reveal>

            <Reveal delay={280} className="mt-12 space-y-8">
              {[
                {
                  label: "Correo",
                  value: "contacto@noventor.com",
                  note: "Respondemos en menos de 48h con preguntas concretas. No con una plantilla.",
                },
                {
                  label: "Alianzas e inversión",
                  value: "alianzas@noventor.com",
                  note: "Para conversaciones sobre partnerships estratégicos o inversión.",
                },
                {
                  label: "Prensa",
                  value: "prensa@noventor.com",
                  note: "Para medios de comunicación e inquietudes institucionales.",
                },
              ].map((c) => (
                <div key={c.label} className="pt-6 border-t border-border-soft">
                  <div className="text-caption uppercase tracking-[0.22em] text-gold mb-1">{c.label}</div>
                  <div className="text-h3 font-semibold text-ivory mb-2">{c.value}</div>
                  <p className="text-small text-ivory/50 leading-relaxed">{c.note}</p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Derecha · form de contacto */}
          <Reveal delay={200}>
            <div className="rounded-card border border-gold/20 bg-surface-elevated overflow-hidden">
              <div className="h-[2px] bg-gold-gradient" />
              <div className="p-8">
                <div className="text-h3 font-bold text-ivory mb-1">Inicia una conversación</div>
                <p className="text-small text-ivory/50 mb-8">
                  Cuéntanos sobre tu organización y el problema que quieres resolver.
                </p>

                <form className="space-y-5">
                  <div>
                    <label className="block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-2">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-2">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      placeholder="tu@empresa.com"
                      className="w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-2">
                      Organización
                    </label>
                    <input
                      type="text"
                      placeholder="Nombre de tu empresa o institución"
                      className="w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-2">
                      Motivo del contacto
                    </label>
                    <select className="w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-4 py-3 focus:outline-none focus:border-gold/40 transition-colors">
                      <option value="">Selecciona una opción</option>
                      <option value="aulentra">Información sobre Aulentra</option>
                      <option value="partnership">Alianza estratégica</option>
                      <option value="inversion">Inversión</option>
                      <option value="prensa">Prensa</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-2">
                      Mensaje
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Cuéntanos el problema que quieres resolver..."
                      className="w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-[6px] bg-gold text-obsidian font-semibold text-small tracking-wide py-3.5 hover:bg-gold-deep transition-colors"
                  >
                    Enviar mensaje
                  </button>
                  <p className="text-[11px] text-ivory/30 text-center leading-relaxed">
                    Tu información solo se usa para esta conversación.
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
}
