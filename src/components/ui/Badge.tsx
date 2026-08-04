import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Aceptado por compatibilidad; el estilo es uniforme en toda la web. */
  tone?: "gold" | "neutral";
}

/**
 * Badge — eyebrow uniforme de sección. Una sola identidad en toda la web:
 * píldora con borde dorado, punto de acento, texto en degradado dorado y
 * tracking amplio. Misma presencia y peso en todas las secciones, sin importar
 * el `tone` que reciba (se mantiene el prop solo por compatibilidad).
 */
export function Badge({ className, tone: _tone = "gold", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.07] px-3.5 py-[7px] text-[11px] font-semibold uppercase tracking-[0.28em]",
        className,
      )}
      {...props}
    >
      <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
      <span className="bg-gold-gradient bg-clip-text text-transparent">{children}</span>
    </span>
  );
}
