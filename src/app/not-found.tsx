import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Página no encontrada — Noventor",
  description: "Esta ruta no existe. Volvamos al inicio o pasemos a contacto.",
};

/**
 * 404 personalizado de Noventor — mantiene Header + Footer (vienen del
 * layout) y respeta la identidad editorial Obsidian + oro.
 */
export default function NotFound() {
  return (
    <SectionWrapper tone="dark" spacing="xl">
      <div className="max-w-[760px]">
        <Reveal>
          <Badge tone="neutral">Error 404</Badge>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6">
            <span className="font-mono text-[88px] sm:text-[120px] md:text-[180px] leading-none font-extralight bg-gold-gradient bg-clip-text text-transparent select-none">
              404
            </span>
            <span className="text-h3 sm:text-h2 text-ivory/55 italic font-serif leading-tight">
              Esta ruta<br />no existe.
            </span>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-10 text-body-l text-ivory/75 max-w-[560px]">
            Pero seguimos aquí para resolver lo que sí necesitas. Si llegaste
            siguiendo un enlace roto, vuelve al inicio o háblanos directo y te
            damos un próximo paso concreto.
          </p>
        </Reveal>

        <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
          <Button href="/" variant="primary">Volver al inicio</Button>
          <Button href="/contacto" variant="secondary">Hablar con nosotros</Button>
        </Reveal>

        <Reveal delay={320} className="mt-14 h-px w-28 bg-gold-gradient" />
      </div>
    </SectionWrapper>
  );
}
