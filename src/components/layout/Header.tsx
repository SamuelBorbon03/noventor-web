"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { NAV_LINKS, NAV_CTA } from "./nav-config";
import { MobileNav } from "./MobileNav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // Header scroll-aware: bg pasa de translúcido a casi opaco al scrollear,
  // dando sensación de "lift" sin shrink. Throttled vía rAF para no saturar.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // El panel /admin tiene su propio chrome (AdminShell). Ocultamos el Header
  // público en cualquier ruta bajo /admin. El early return DEBE ir después de
  // todos los hooks para no violar las rules of hooks de React.
  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={cn(
        "sticky top-0 z-30 backdrop-blur-md transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled
          ? "bg-obsidian/95 shadow-card"
          : "bg-obsidian/60"
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" aria-label="Ir al inicio" className="inline-flex items-center">
            <Wordmark tone="ivory" size="md" withSymbol />
          </Link>

          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-small font-medium transition-colors relative",
                    active
                      ? "text-gold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[26px] after:h-px after:bg-gold-gradient"
                      : "text-ivory/80 hover:text-ivory"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button href={NAV_CTA.href} variant="primary" className="!py-2.5 !px-5 !text-small">
              {NAV_CTA.label}
            </Button>
          </nav>

          <MobileNav />
        </div>
      </Container>
      {/* Hairline dorada — delimita el header y marca el cambio de sección hacia el contenido */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </header>
  );
}
