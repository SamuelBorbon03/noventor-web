"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface Step {
  readonly n: string;
  readonly title: string;
  readonly brief: string;
  readonly body: string;
}

interface CycleSectionProps {
  steps: readonly Step[];
  helper: string;
}

/**
 * CycleSection — timeline interactiva de las 6 fases del ciclo Noventor.
 *
 * Comportamiento:
 *   · Cada fase muestra siempre número, título y brief de una línea.
 *   · Click en una fase → expande detalle completo abajo (panel único).
 *   · Click en la fase activa → colapsa el detalle.
 *   · Click en otra fase → cambia el contenido del panel con fade.
 *
 * El link "Ver el proceso completo" sigue llevando a /enfoque para los
 * principios + las 7 reglas que viven solo allá.
 */
export function CycleSection({ steps, helper }: CycleSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeStep = activeIndex !== null ? steps[activeIndex] : null;

  return (
    <>
      <p className="text-small text-ivory/45 italic mb-8">{helper}</p>

      <div
        role="tablist"
        aria-label="Fases del ciclo Noventor"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-8"
      >
        {steps.map((s, i) => {
          const isActive = activeIndex === i;
          return (
            <button
              key={s.n}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls="cycle-detail-panel"
              onClick={() => setActiveIndex(isActive ? null : i)}
              className={cn(
                "group text-left pt-4 border-t-2 transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian rounded-sm",
                isActive
                  ? "border-gold"
                  : "border-gold/40 hover:border-gold/80"
              )}
            >
              <div
                className={cn(
                  "font-mono text-caption tracking-wider mb-2 transition-colors",
                  isActive ? "text-gold" : "text-gold/75"
                )}
              >
                {s.n}
              </div>
              <div
                className={cn(
                  "text-h3 font-bold mb-2 leading-tight transition-colors",
                  isActive ? "text-ivory" : "text-ivory group-hover:text-ivory"
                )}
              >
                {s.title}
              </div>
              <p className="text-small text-ivory/60 leading-relaxed">
                {s.brief}
              </p>
            </button>
          );
        })}
      </div>

      {/* Detail panel — aparece bajo la grilla cuando hay fase activa */}
      <div
        id="cycle-detail-panel"
        role="region"
        aria-live="polite"
        className={cn(
          "grid transition-[grid-template-rows,opacity,margin-top] duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]",
          activeStep
            ? "grid-rows-[1fr] opacity-100 mt-8"
            : "grid-rows-[0fr] opacity-0 mt-0"
        )}
      >
        <div className="overflow-hidden">
          {activeStep && (
            <div
              key={activeStep.n}
              className="relative p-6 md:p-8 rounded-card bg-surface border border-gold/30 animate-fade-in-up"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />

              <div className="flex items-baseline justify-between gap-4 mb-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-caption text-gold tracking-wider">
                    {activeStep.n}
                  </span>
                  <span className="text-h2 font-bold text-ivory">
                    {activeStep.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Cerrar detalle"
                  className="text-ivory/55 hover:text-gold transition-colors text-body leading-none p-1"
                >
                  ✕
                </button>
              </div>

              <p className="text-body text-ivory/85 leading-relaxed max-w-[780px]">
                {activeStep.body}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
