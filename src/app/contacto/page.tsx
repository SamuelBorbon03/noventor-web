import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contacto/ContactForm";

export default function ContactoPage() {
  return (
    <>
      <SectionWrapper tone="dark" spacing="xl">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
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

            <Reveal delay={280} className="mt-10">
              <div className="pt-6 border-t border-border-soft">
                <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Cómo respondemos</div>
                <p className="text-small text-ivory/55 leading-relaxed max-w-[440px]">
                  Escríbenos por el formulario y te respondemos en menos de 48 horas —
                  con preguntas concretas, no con una plantilla.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Derecha · form de contacto (funcional) */}
          <Reveal delay={200}>
            <ContactForm />
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
}
