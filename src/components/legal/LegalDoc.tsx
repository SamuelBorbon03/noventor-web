import { SectionWrapper } from "@/components/ui/SectionWrapper";

/**
 * LegalDoc — contenedor compartido para las páginas legales (privacidad,
 * términos, aviso legal). Da el encabezado y estiliza el cuerpo con variantes
 * de Tailwind, para que cada página escriba solo el contenido semántico.
 */
export function LegalDoc({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <SectionWrapper tone="dark" spacing="xl">
      <article className="max-w-[760px] mx-auto">
        <header className="mb-10">
          <p className="text-caption uppercase tracking-[0.22em] text-gold mb-3">Legal</p>
          <h1 className="text-display text-ivory font-bold leading-tight">{title}</h1>
          <p className="mt-4 text-small text-ivory/45">Última actualización: {updated}</p>
        </header>
        <div
          className="space-y-9 [&_section]:space-y-3 [&_h2]:text-h3 [&_h2]:font-semibold [&_h2]:text-ivory [&_p]:text-body [&_p]:text-ivory/70 [&_p]:leading-relaxed [&_ul]:mt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:text-body [&_ul]:text-ivory/70 [&_li]:marker:text-gold/60 [&_strong]:text-ivory [&_strong]:font-semibold [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-2"
        >
          {children}
        </div>
      </article>
    </SectionWrapper>
  );
}
