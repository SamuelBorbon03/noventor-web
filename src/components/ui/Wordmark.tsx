import Image from "next/image";
import { cn } from "@/lib/cn";

type Tone = "ivory" | "obsidian" | "gold";

interface WordmarkProps {
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  /** Si true, muestra el isotipo premium (PNG del brand kit) antes del wordmark. */
  withSymbol?: boolean;
  className?: string;
}

const tones: Record<Tone, string> = {
  ivory:    "text-ivory",
  obsidian: "text-obsidian",
  gold:     "text-gold",
};

const sizes = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

// Alto del isotipo en píxeles para cada tamaño (el PNG es cuadrado)
const symbolSizes: Record<"sm" | "md" | "lg", number> = {
  sm: 28,
  md: 36,
  lg: 44,
};

/**
 * NoventorSymbol — isotipo PREMIUM del brand kit (PNG con alpha real).
 *
 * Sprint B-2 · 2026-04-27 — migración de `noventor_isotipo_dark.png` (con
 * fondo obsidiana propio + truco mix-blend-mode) a la versión transparent.
 * Elimina dependencia de blend modes y permite usar el isotipo sobre
 * cualquier surface sin parches rectangulares. `translate-y-[1px]` corrige
 * la baseline óptica respecto al wordmark de texto.
 */
function NoventorSymbol({ size }: { size: number }) {
  return (
    <Image
      src="/brand/noventor_isotipo_transparent.png"
      alt="Isotipo Noventor"
      width={size}
      height={size}
      priority
      draggable={false}
      className="shrink-0 select-none translate-y-[1px]"
    />
  );
}

/**
 * Wordmark — isotipo premium (PNG oficial del brand kit) + texto NOVENTOR.
 */
export function Wordmark({
  tone = "ivory",
  size = "md",
  withSymbol = false,
  className,
}: WordmarkProps) {
  const px = symbolSizes[size];

  return (
    <span
      className={cn("inline-flex items-center gap-3", className)}
      aria-label="Noventor"
    >
      {withSymbol && <NoventorSymbol size={px} />}
      <span
        className={cn(
          "font-medium uppercase tracking-[0.32em] leading-none",
          tones[tone],
          sizes[size]
        )}
      >
        NOVENTOR
      </span>
    </span>
  );
}
