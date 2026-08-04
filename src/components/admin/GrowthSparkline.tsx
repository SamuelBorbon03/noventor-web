interface GrowthSparklineProps {
  points: number[];
  color?: string;
  height?: number;
}

/**
 * GrowthSparkline — SVG inline liviano para mostrar tendencia compacta.
 * Usa curva Catmull-Rom-like (bezier smooth) para lucir más premium que una polilínea.
 */
export function GrowthSparkline({ points, color = "#4F46E5", height = 64 }: GrowthSparklineProps) {
  const W = 280;
  const H = height;
  const PAD = 4;

  // Sin datos aún — estado vacío sobrio en lugar de romper con Math.max/min sobre [].
  if (points.length === 0) {
    return (
      <div
        className="w-full rounded-lg border border-dashed border-border-soft/70 bg-surface/40 flex items-center justify-center"
        style={{ height }}
      >
        <span className="text-caption text-ivory/35">Sin datos aún</span>
      </div>
    );
  }

  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  const step = (W - PAD * 2) / (points.length - 1);
  const coords = points.map((p, i) => ({
    x: PAD + step * i,
    y: PAD + (1 - (p - min) / range) * (H - PAD * 2),
  }));

  // Curva suave con bezier cuadráticas usando puntos medios como controls
  const path = coords
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      const prev = coords[i - 1];
      const midX = (prev.x + pt.x) / 2;
      return `Q ${midX.toFixed(1)} ${prev.y.toFixed(1)} ${midX.toFixed(1)} ${((prev.y + pt.y) / 2).toFixed(1)} T ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    })
    .join(" ");

  const areaPath = `${path} L ${coords[coords.length - 1].x.toFixed(1)} ${H - PAD} L ${coords[0].x.toFixed(1)} ${H - PAD} Z`;

  const last = coords[coords.length - 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }}>
      <path d={areaPath} fill={color} opacity="0.12" />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last.x} cy={last.y} r="3" fill={color} stroke="#0F1219" strokeWidth="1.5" />
    </svg>
  );
}
