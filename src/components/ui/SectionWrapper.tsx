import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";
import { Container } from "./Container";

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  /** Tono visual de la sección — determina bg y color de texto. */
  tone?: "dark" | "elevated" | "light";
  /** Tamaño del padding vertical. */
  spacing?: "sm" | "md" | "lg" | "xl";
  /** Elemento HTML semántico a renderizar. */
  as?: "section" | "article" | "div";
  /** Anchor para enlaces internos (opcional). */
  id?: string;
}

const toneClasses: Record<NonNullable<SectionWrapperProps["tone"]>, string> = {
  // dark = obsidiana (fondo dominante de marca)
  dark:     "bg-obsidian text-ivory",
  // elevated = surface sobre obsidiana (card-like, para variar ritmo)
  elevated: "bg-surface text-ivory",
  // light = marfil claro (secciones claras selectivas, ej. documentos)
  light:    "bg-paper text-graphite",
};

const spacingClasses: Record<NonNullable<SectionWrapperProps["spacing"]>, string> = {
  sm: "py-8 md:py-10",
  md: "py-10 md:py-14",
  lg: "py-14 md:py-20",
  xl: "py-20 md:py-28",
};

export function SectionWrapper({
  className,
  tone = "dark",
  spacing = "md",
  as: Tag = "section",
  id,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <Tag
      id={id}
      className={cn(toneClasses[tone], spacingClasses[spacing], className)}
      {...props}
    >
      <Container>{children}</Container>
    </Tag>
  );
}
