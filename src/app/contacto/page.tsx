import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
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

      {/* ─── Formulario ───
          Sección con bg deeper (#05060A · obsidiana exacta del brand kit
          y del fondo nativo del logo PNG) para que el isotipo se integre
          sin recuadro. Crea un "well" sutilmente más oscuro que da
          profundidad a la sección — efecto premium, no jarring. */}
      <SectionWrapper tone="dark" spacing="lg" className="!bg-[#05060A] border-t border-border-soft">
        <div className="grid lg:grid-cols-[1fr_460px] gap-12 lg:items-stretch">
          {/* Columna izq: contexto + promesa anclada al fondo */}
          <div className="flex flex-col">
            <Reveal>
              <Badge tone="gold">{contacto.form.eyebrow}</Badge>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 text-h1 text-ivory font-bold max-w-[480px]">{contacto.form.headline}</h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-body-l text-ivory/75 max-w-[460px]">{contacto.form.helper}</p>
            </Reveal>

            {/* Brand mark · logo primary alta resolución (600×290) del
                brand kit oficial. La sección tiene bg #05060A igual al
                PNG → recuadro invisible. */}
            <Reveal delay={300} className="mt-12 lg:mt-0 lg:flex-1 lg:flex lg:items-center">
              <div className="flex flex-col items-start gap-7 max-w-[460px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/noventor_logo_primary_dark.png"
                  alt="Logo Noventor"
                  width={300}
                  height={145}
                  draggable={false}
                  className="block select-none shrink-0"
                />
                <p className="font-serif italic text-h2 text-ivory/85 leading-snug">
                  {contacto.brandMark.slogan}
                </p>
              </div>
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
