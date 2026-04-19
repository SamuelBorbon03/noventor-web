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
 * NoventorSymbol — isotipo PREMIUM del brand kit exacto aprobado.
 * Usa el PNG oficial `noventor_isotipo_dark.png` (N con bevels y gradiente).
 *
 * Truco de integración: el PNG tiene su propio fondo obsidiana ligeramente
 * diferente al body. Aplicamos `mix-blend-mode: lighten` para que el fondo
 * del PNG se fusione con el del body y el parche rectangular desaparezca,
 * dejando solo la N dorada flotando sobre el obsidiana real.
 */
function NoventorSymbol({ size }: { size: number }) {
  return (
    <Image
      src="/brand/noventor_isotipo_dark.png"
      alt="Isotipo Noventor"
      width={size}
      height={size}
      priority
      draggable={false}
      className="shrink-0 select-none"
      style={{ mixBlendMode: "lighten" }}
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
