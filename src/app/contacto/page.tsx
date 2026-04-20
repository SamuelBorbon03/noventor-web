import type { Metadata } from "next";
import Image from "next/image";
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

      {/* ─── Formulario ─── */}
      <SectionWrapper tone="dark" spacing="lg" className="border-t border-border-soft">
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

            {/* Brand mark · isotipo PNG dentro de chip obsidian (mismo bg
                exacto del PNG #05060A → seam invisible) + slogan abajo
                · alineado a la izquierda · centrado vertical en el void */}
            <Reveal delay={300} className="mt-12 lg:mt-0 lg:flex-1 lg:flex lg:items-center">
              <div className="flex flex-col items-start gap-7 max-w-[460px]">
                <span
                  className="inline-flex items-center justify-center rounded-lg shrink-0"
                  style={{ background: "#05060A", padding: "20px" }}
                >
                  <Image
                    src="/brand/noventor_isotipo_dark.png"
                    alt="Isotipo Noventor"
                    width={120}
                    height={120}
                    draggable={false}
                    className="shrink-0 select-none block"
                  />
                </span>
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
