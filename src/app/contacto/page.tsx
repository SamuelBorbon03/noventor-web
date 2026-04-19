import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Provisional } from "@/components/ui/Provisional";
import { contacto } from "@/content/contacto";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contacto — Noventor",
  description: contacto.hero.subtitle,
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow={contacto.hero.eyebrow}
        headline={contacto.hero.headline}
        subtitle={contacto.hero.subtitle}
      />

      {/* ─── Formulario ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_460px] gap-12">
          {/* Columna izq: contexto */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3 flex-wrap">
                <Badge tone="gold">{contacto.form.eyebrow}</Badge>
                <Provisional>Form provisional</Provisional>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[480px]">{contacto.form.headline}</h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-body-l text-ivory/75 max-w-[460px]">{contacto.form.helper}</p>
            </Reveal>
            <Reveal delay={240} className="mt-8 max-w-[460px]">
              <p className="text-small text-ivory/55 italic leading-relaxed">{contacto.form.support}</p>
            </Reveal>
          </div>

          {/* Columna der: form (client component) */}
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </SectionWrapper>

      {/* ─── Canales ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
        <Reveal><Badge tone="neutral">{contacto.canales.eyebrow}</Badge></Reveal>

        <div className="mt-10 grid sm:grid-cols-3 gap-6 max-w-[820px]">
          {contacto.canales.items.map((c) => (
            <Reveal key={c.label}>
              <div className="pt-4 border-t border-gold/40">
                <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">{c.label}</div>
                {c.href ? (
                  <a href={c.href} className="text-body text-ivory hover:text-gold transition-colors">{c.value}</a>
                ) : (
                  <span className="text-body text-ivory">{c.value}</span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300} className="mt-16 max-w-[680px]">
          <p className="font-serif italic text-h3 text-gold-soft border-l-2 border-gold pl-5">{contacto.signature}</p>
        </Reveal>
      </SectionWrapper>
    </>
  );
}
