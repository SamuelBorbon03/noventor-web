interface NoventorIsotipoProps {
  /** Tamaño en píxeles (alto · el SVG escala proporcional). Default: 88. */
  size?: number;
  className?: string;
}

/**
 * NoventorIsotipo — versión SVG inline premium del isotipo N.
 *
 * Reconstruye los 3 paths del isotipo con gradiente oro de 5 paradas +
 * highlight overlay + drop shadow sutil — buscando matchear el "premium
 * feel" del PNG del brand kit pero SIN el problema del fondo (transparente
 * nativo, sin recuadro, sin necesidad de mix-blend-mode).
 *
 * Funciona en cualquier fondo y dentro de cualquier stacking context (a
 * diferencia del PNG con mix-blend-mode, que se rompe dentro de Reveal
 * por el transform que crea un nuevo stacking context).
 */
export function NoventorIsotipo({ size = 88, className }: NoventorIsotipoProps) {
  // viewBox que incluye espacio para drop shadow
  const ratio = 144 / 175;
  const uid = `iso-${size}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-7 11 175 144"
      width={size}
      height={Math.round(size * ratio)}
      className={className}
      role="img"
      aria-label="Isotipo Noventor"
    >
      <defs>
        {/* Gradiente oro principal · 5 paradas para riqueza tonal */}
        <linearGradient id={`${uid}-main`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#F2DAA6" />
          <stop offset="22%"  stopColor="#E5CE9F" />
          <stop offset="50%"  stopColor="#D8C29C" />
          <stop offset="78%"  stopColor="#B89D70" />
          <stop offset="100%" stopColor="#8A7456" />
        </linearGradient>

        {/* Highlight diagonal sutil para sensación de bevel */}
        <linearGradient id={`${uid}-shine`} x1="0%" y1="0%" x2="60%" y2="80%">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="60%"  stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Drop shadow sutil para profundidad */}
        <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" />
          <feOffset dx="0" dy="2" result="off" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.45" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Capa base · N con gradiente principal + sombra */}
      <g filter={`url(#${uid}-shadow)`}>
        <path d="M 0,152 L 0,18 L 33,36 L 33,107 Z"     fill={`url(#${uid}-main)`} />
        <path d="M 18,18 L 55,18 L 156,129 L 118,129 Z" fill={`url(#${uid}-main)`} />
        <path d="M 124,52 L 161,18 L 161,78 Z"          fill={`url(#${uid}-main)`} />
      </g>

      {/* Capa highlight · brillo diagonal para acabado premium */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d="M 0,152 L 0,18 L 33,36 L 33,107 Z"     fill={`url(#${uid}-shine)`} />
        <path d="M 18,18 L 55,18 L 156,129 L 118,129 Z" fill={`url(#${uid}-shine)`} />
        <path d="M 124,52 L 161,18 L 161,78 Z"          fill={`url(#${uid}-shine)`} />
      </g>
    </svg>
  );
}
