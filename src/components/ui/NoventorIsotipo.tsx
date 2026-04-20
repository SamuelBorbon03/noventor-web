interface NoventorIsotipoProps {
  /** Tamaño en píxeles (alto · el SVG escala proporcional). Default: 88. */
  size?: number;
  className?: string;
}

/**
 * NoventorIsotipo — versión SVG inline del isotipo N premium.
 *
 * Reconstruye los 3 paths de la "N" con gradiente oro exacto del brand kit,
 * sin fondo (transparente) — eliminando el "recuadro" del PNG dark cuando
 * se usa sobre fondos que no son exactamente #05060A.
 *
 * Mismo diseño que el isotipo PNG aprobado, mismas paradas de gradiente.
 */
export function NoventorIsotipo({ size = 88, className }: NoventorIsotipoProps) {
  // Ratio nativo del path: 134 alto / 161 ancho ≈ 0.832
  const ratio = 134 / 161;
  const gradId = `noventor-iso-${size}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-5 13 171 144"
      width={size}
      height={Math.round(size * ratio)}
      className={className}
      role="img"
      aria-label="Isotipo Noventor"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#E5CE9F" />
          <stop offset="40%"  stopColor="#D8C29C" />
          <stop offset="100%" stopColor="#B89D70" />
        </linearGradient>
      </defs>
      <path d="M 0,152 L 0,18 L 33,36 L 33,107 Z" fill={`url(#${gradId})`} />
      <path d="M 18,18 L 55,18 L 156,129 L 118,129 Z" fill={`url(#${gradId})`} />
      <path d="M 124,52 L 161,18 L 161,78 Z" fill={`url(#${gradId})`} />
    </svg>
  );
}
