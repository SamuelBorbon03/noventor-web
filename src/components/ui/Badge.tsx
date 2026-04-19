import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "gold" | "neutral";
}

/**
 * Badge — pill corto en mayúsculas con tracking amplio.
 * Tono "gold": label dorado de alta jerarquía sobre dark.
 * Tono "neutral": gris discreto.
 */
export function Badge({ className, tone = "gold", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[9999px] px-3 py-1.5 text-caption uppercase tracking-[0.2em]",
        tone === "gold" &&
          "border border-gold/40 bg-gold/10 text-gold",
        tone === "neutral" &&
          "border border-border bg-surface text-ivory/70",
        className
      )}
      {...props}
    />
  );
}
