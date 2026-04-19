import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-soft bg-obsidian">
      <Container>
        <div className="flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <Wordmark tone="ivory" size="md" withSymbol />
            <p className="text-small text-ivory/60 max-w-sm tracking-[0.08em] uppercase">
              Progreso · Investigación · Solución
            </p>
          </div>

          <nav aria-label="Navegación del pie" className="flex gap-6 text-small text-ivory/70">
            <Link href="#contacto" className="transition-colors hover:text-gold">
              Hablemos
            </Link>
          </nav>
        </div>

        <div className="border-t border-border-soft py-6">
          <p className="text-small text-ivory/50">
            © {currentYear} Noventor. Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
