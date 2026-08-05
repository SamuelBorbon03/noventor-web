"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Lamina — el único recurso gráfico protagonista de /capacidades.
 *
 * Un solo dibujo de 1200×420 dividido en cinco regiones. Las figuras que
 * acompañan a cada capacidad NO son cinco dibujos distintos: son cinco
 * recortes (`<Recorte>`) del MISMO SVG. Por eso la identidad no hay que
 * mantenerla — es imposible perderla, porque el material gráfico es
 * físicamente el mismo objeto.
 *
 * Gramática del trazo, deliberada:
 *   · Lo investigado es curvo; lo construido es ortogonal.
 *   · Punteado = lo que la organización ya tiene. Sólido = lo que construimos.
 *   · El último trazo sale del lienzo sin cerrarse: la capacidad continúa
 *     después del proyecto.
 *
 * Interacción: señalar una región (o su nombre) ilumina esa y atenúa las
 * otras cuatro. Cada región y cada nombre navegan a su capacidad. Las áreas
 * de detección son rectángulos transparentes que cubren la franja completa —
 * sin ellos el cursor solo reaccionaría encima de un trazo de 1,5px.
 */

type Pie = { readonly n: string; readonly id: string; readonly corto: string };

/** Franja de detección de cada región: [x, y, ancho, alto]. */
const HIT: ReadonlyArray<readonly [number, number, number, number]> = [
  [-6, 14, 306, 390],
  [300, 14, 240, 390],
  [540, 14, 280, 390],
  [820, 14, 180, 390],
  [1000, 14, 220, 390],
];

/** Recuadro que enmarca cada región cuando se recorta para una figura. */
const CROP = [
  "0 40 300 380",
  "310 140 250 270",
  "580 130 240 250",
  "810 60 220 340",
  "990 120 230 250",
] as const;

const REGIONES: readonly ReactNode[] = [
  // 01 · Comprender — el contexto disperso entra y sale convertido en causas.
  <>
    <g strokeWidth="1.6" strokeDasharray="5 7" className="nv-fluye">
      <line x1="10" y1="76" x2="120" y2="76" strokeOpacity=".2" />
      <line x1="10" y1="118" x2="120" y2="118" strokeOpacity=".3" />
      <line x1="10" y1="164" x2="120" y2="164" strokeOpacity=".16" />
      <line x1="10" y1="221" x2="120" y2="221" strokeOpacity=".34" />
      <line x1="10" y1="278" x2="120" y2="278" strokeOpacity=".18" />
      <line x1="10" y1="334" x2="120" y2="334" strokeOpacity=".28" />
      <line x1="10" y1="380" x2="120" y2="380" strokeOpacity=".22" />
    </g>
    <path d="M120 396 C200 396, 210 136, 300 142" strokeWidth="2.2" strokeDasharray="7 9" strokeOpacity=".45" />
    <g strokeWidth="2.4">
      <circle cx="168" cy="346" r="5" />
      <circle cx="200" cy="251" r="5" />
      <circle cx="262" cy="166" r="5" />
    </g>
  </>,

  // 02 · Diseñar — ortogonal: un módulo construido, tres previstos.
  <>
    <g strokeWidth="1.4" strokeOpacity=".3">
      <line x1="300" y1="186" x2="330" y2="186" />
      <line x1="300" y1="246" x2="330" y2="246" />
      <line x1="300" y1="306" x2="330" y2="306" />
    </g>
    <rect x="330" y="164" width="150" height="92" rx="6" strokeWidth="2.4" strokeOpacity=".6" fill="currentColor" fillOpacity=".05" />
    <rect x="330" y="278" width="88" height="56" rx="6" strokeWidth="1.8" strokeOpacity=".32" />
    <rect x="440" y="268" width="74" height="120" rx="6" strokeWidth="1.8" strokeOpacity=".32" />
    <rect x="492" y="172" width="52" height="44" rx="6" strokeWidth="1.8" strokeOpacity=".32" />
  </>,

  // 03 · Automatizar — el ciclo. El trazo de retorno es el que lo hace sistema.
  <>
    <line x1="514" y1="236" x2="596" y2="251" strokeWidth="1.8" strokeOpacity=".32" />
    <circle cx="700" cy="256" r="72" strokeWidth="1.8" strokeOpacity=".32" />
    <circle cx="700" cy="256" r="104" strokeWidth="1.6" strokeOpacity=".13" strokeDasharray="490 155" />
    <circle cx="700" cy="256" r="5" strokeWidth="2.2" />
    <g fill="currentColor" fillOpacity=".6" stroke="none">
      <circle cx="772" cy="256" r="4" />
      <circle cx="700" cy="184" r="4" />
      <circle cx="628" cy="256" r="4" />
      <circle cx="700" cy="328" r="4" />
    </g>
    <path d="M628 256 C570 296, 570 336, 514 346" strokeWidth="1.4" strokeDasharray="7 9" strokeOpacity=".3" />
  </>,

  // 04 · Conectar — varias fuentes convergen en un punto de decisión.
  <>
    <g strokeWidth="1.4" strokeDasharray="7 9" strokeOpacity=".24" className="nv-fluye">
      <path d="M844 62 C872 140, 900 212, 930 256" />
      <path d="M898 52 C910 142, 922 214, 930 256" />
      <path d="M840 396 C890 340, 908 288, 930 256" />
      <path d="M902 404 C918 350, 928 292, 930 256" />
    </g>
    <line x1="772" y1="256" x2="922" y2="256" strokeWidth="1.8" strokeOpacity=".32" />
    <circle cx="930" cy="256" r="4.5" fill="currentColor" stroke="none" className="nv-nodo" />
    <line x1="930" y1="256" x2="988" y2="256" strokeWidth="2.2" strokeOpacity=".5" />
    <path d="M980 249 L992 256 L980 263" strokeWidth="2.2" strokeOpacity=".5" />
  </>,

  // 05 · Desarrollar — la escalera sube y la última línea sale sin cerrarse.
  <>
    <g strokeWidth="2.2">
      <line x1="1012" y1="346" x2="1054" y2="346" strokeOpacity=".18" />
      <line x1="1042" y1="298" x2="1090" y2="298" strokeOpacity=".26" />
      <line x1="1078" y1="250" x2="1126" y2="250" strokeOpacity=".34" />
      <line x1="1114" y1="202" x2="1162" y2="202" strokeOpacity=".42" />
      <line x1="1150" y1="154" x2="1198" y2="154" strokeOpacity=".5" />
      <line x1="1054" y1="346" x2="1054" y2="298" strokeOpacity=".2" />
      <line x1="1090" y1="298" x2="1090" y2="250" strokeOpacity=".28" />
      <line x1="1126" y1="250" x2="1126" y2="202" strokeOpacity=".36" />
      <line x1="1162" y1="202" x2="1162" y2="154" strokeOpacity=".44" />
    </g>
    <line x1="992" y1="256" x2="1012" y2="346" strokeWidth="1.2" strokeOpacity=".24" />
    <circle cx="1198" cy="154" r="5" strokeWidth="2.2" />
    <line x1="1198" y1="149" x2="1206" y2="132" strokeWidth="1.2" strokeOpacity=".4" />
  </>,
];

/** Recorte de una región, para la figura al margen de cada capacidad. */
export function Recorte({ region, className }: { region: number; className?: string }) {
  return (
    <svg
      viewBox={CROP[region]}
      className={cn("block h-auto w-full text-gold", className)}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {REGIONES[region]}
    </svg>
  );
}

export function Lamina({ pies, alt }: { pies: readonly Pie[]; alt: string }) {
  const [activa, setActiva] = useState<number | null>(null);

  return (
    <>
      <svg
        viewBox="-6 0 1226 460"
        className="h-auto w-full text-gold"
        fill="none"
        stroke="currentColor"
        role="img"
        aria-label={alt}
      >
        {/* Divisores: dicen dónde empieza y termina cada capacidad. */}
        <g stroke="#2A2E38" strokeWidth="1" strokeOpacity=".55">
          <line x1="300" y1="14" x2="300" y2="404" />
          <line x1="540" y1="14" x2="540" y2="404" />
          <line x1="820" y1="14" x2="820" y2="404" />
          <line x1="1000" y1="14" x2="1000" y2="404" />
        </g>

        <g className="font-mono" fill="currentColor" stroke="none" fontSize="17" fontWeight="300">
          {[16, 316, 556, 836, 1016].map((x, i) => (
            <text key={x} x={x} y="30" fillOpacity={activa === null ? 0.3 : activa === i ? 1 : 0.12} className="transition-[fill-opacity] duration-300">
              {pies[i]?.n}
            </text>
          ))}
        </g>

        {REGIONES.map((contenido, i) => (
          <g
            key={i}
            className={cn(
              "cursor-pointer transition-[opacity,filter] duration-[450ms]",
              activa !== null && activa !== i && "opacity-15",
              activa === i && "brightness-[1.45]",
            )}
            onMouseEnter={() => setActiva(i)}
            onMouseLeave={() => setActiva(null)}
          >
            <rect x={HIT[i][0]} y={HIT[i][1]} width={HIT[i][2]} height={HIT[i][3]} fill="transparent" stroke="none" />
            {contenido}
          </g>
        ))}
      </svg>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {pies.map((p, i) => (
          <Link
            key={p.id}
            href={`#${p.id}`}
            onMouseEnter={() => setActiva(i)}
            onMouseLeave={() => setActiva(null)}
            className={cn(
              "block border-t pt-2.5 text-caption tracking-[0.04em] transition-colors duration-300",
              activa === i ? "border-gold-deep text-gold" : "border-border-soft text-ivory/45 hover:text-gold",
            )}
          >
            {p.n} · {p.corto}
          </Link>
        ))}
      </div>
    </>
  );
}
