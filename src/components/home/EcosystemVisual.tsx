"use client";

import Image from "next/image";

/**
 * EcosystemVisual — visual del hero: Noventor como hub central
 * rodeado de sus herramientas. Aulentra activa, dos próximamente.
 */
export function EcosystemVisual() {
  return (
    <div className="relative w-full h-[420px] md:h-[480px] select-none" aria-hidden="true">
      {/* Fondo con glow central sutil */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 rounded-full bg-gold/[0.04] blur-3xl" />
      </div>

      {/* Hub central — Noventor */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Anillo pulsante */}
          <div className="absolute inset-0 rounded-full border border-gold/20 scale-[1.6] animate-[ping_4s_ease-in-out_infinite] opacity-30" />
          <div className="absolute inset-0 rounded-full border border-gold/10 scale-[2.2]" />
          {/* Hub — círculo con borde dorado + isotipo PNG premium */}
          <div className="relative z-10 w-20 h-20 rounded-full bg-surface-elevated border border-gold/30 flex items-center justify-center shadow-[0_0_40px_rgba(216,194,156,0.15)] overflow-hidden">
            <Image
              src="/brand/noventor_isotipo_transparent.png"
              alt=""
              width={44}
              height={44}
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Líneas de conexión SVG */}
        <svg
          className="absolute inset-0 -z-0 overflow-visible pointer-events-none"
          style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
          width="400" height="360"
          viewBox="-200 -180 400 360"
        >
          {/* Línea → Aulentra (abajo-izquierda) */}
          <line x1="0" y1="0" x2="-130" y2="130" stroke="#D8C29C" strokeWidth="0.6" strokeOpacity="0.25" strokeDasharray="4 6" />
          {/* Línea → Tool 2 (derecha) */}
          <line x1="0" y1="0" x2="140" y2="60"  stroke="#D8C29C" strokeWidth="0.6" strokeOpacity="0.12" strokeDasharray="4 6" />
          {/* Línea → Tool 3 (arriba-derecha) */}
          <line x1="0" y1="0" x2="110" y2="-120" stroke="#D8C29C" strokeWidth="0.6" strokeOpacity="0.12" strokeDasharray="4 6" />
        </svg>
      </div>

      {/* Card Aulentra — activa (abajo-izquierda) */}
      <div className="absolute bottom-12 left-4 md:left-8 w-[200px]">
        <div className="rounded-card border border-gold/25 bg-surface-elevated overflow-hidden shadow-lifted">
          <div className="h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#3B82F6] to-[#06B6D4]" />
          <div className="px-4 py-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-caption uppercase tracking-[0.18em] text-gold/80">Educación</span>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-pill bg-gold/10 text-gold border border-gold/20">
                Activo
              </span>
            </div>
            <div className="text-small font-semibold text-ivory mb-1">Aulentra</div>
            <div className="text-[11px] text-ivory/55 leading-snug">
              Plataforma educativa para instituciones y formadores
            </div>
            {/* Mini preview */}
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#4F46E5]/30 flex-shrink-0" />
                <div className="flex-1 h-1.5 rounded-pill bg-[#4F46E5]/25" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#3B82F6]/20 flex-shrink-0" />
                <div className="flex-1 h-1.5 rounded-pill bg-surface w-3/4" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#06B6D4]/20 flex-shrink-0" />
                <div className="flex-1 h-1.5 rounded-pill bg-surface w-1/2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Tool 2 — próximamente (derecha-centro) */}
      <div className="absolute right-2 md:right-6 top-1/2 -translate-y-8 w-[178px]">
        <div className="rounded-card border border-border-soft bg-surface overflow-hidden opacity-60">
          <div className="h-[3px] bg-border-strong" />
          <div className="px-4 py-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-caption uppercase tracking-[0.18em] text-ivory/35">Sector</span>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-pill bg-surface-hover text-ivory/40 border border-border-soft">
                Pronto
              </span>
            </div>
            <div className="text-small font-semibold text-ivory/40 mb-1">En investigación</div>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 rounded-pill bg-surface-hover w-full" />
              <div className="h-1.5 rounded-pill bg-surface-hover w-3/4" />
              <div className="h-1.5 rounded-pill bg-surface-hover w-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Card Tool 3 — próximamente (arriba-derecha) */}
      <div className="absolute right-12 md:right-20 top-8 w-[158px]">
        <div className="rounded-card border border-border-soft bg-surface overflow-hidden opacity-40">
          <div className="h-[3px] bg-border-strong" />
          <div className="px-4 py-3">
            <div className="mb-2">
              <span className="text-caption uppercase tracking-[0.18em] text-ivory/30">Sector</span>
            </div>
            <div className="text-small font-semibold text-ivory/30 mb-1">En investigación</div>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 rounded-pill bg-surface-hover w-full" />
              <div className="h-1.5 rounded-pill bg-surface-hover w-2/3" />
            </div>
          </div>
        </div>
      </div>

      {/* Etiqueta flotante · métricas */}
      <div className="absolute top-14 left-10 md:left-16">
        <div className="flex items-center gap-2 px-3 py-2 rounded-card bg-surface-elevated border border-border-soft shadow-card">
          <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-[11px] font-medium text-ivory/60 tracking-wide">Ecosistema activo</span>
        </div>
      </div>
    </div>
  );
}
