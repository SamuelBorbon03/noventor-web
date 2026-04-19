import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Si true, usa ancho reducido ~680px para bloques de lectura larga. */
  narrow?: boolean;
}

/**
 * Container — wrapper con ancho máximo y padding responsive estándar.
 * Ancho por defecto 1120px según el sistema visual de Noventor.
 */
export function Container({ className, narrow = false, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-12 lg:px-0",
        narrow ? "max-w-[680px]" : "max-w-[1120px]",
        className
      )}
      {...props}
    />
  );
}
