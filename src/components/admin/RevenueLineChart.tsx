import type { RevenueSeries } from "@/lib/admin-seed";

/**
 * Estado vacío sobrio para gráficos sin datos.
 * Ícono dorado sutil + leyenda tenue, alineado al alto de los charts (~240px).
 */
function ChartEmptyState({ message }: { message: string }) {
  return (
    <div className="flex h-[240px] flex-col items-center justify-center gap-3 text-center">
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-gold/40"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <path d="m7 14 3-3 3 3 4-5" strokeDasharray="2 3" />
      </svg>
      <p className="text-small text-ivory/40">{message}</p>
    </div>
  );
}

interface RevenueLineChartProps {
  months: string[];
  series: RevenueSeries[];
  currency?: string;
}

/**
 * RevenueLineChart — gráfico de línea SVG inline, una línea por herramienta.
 * Ejes con rótulos mensuales + líneas horizontales de referencia.
 * Usa viewBox escalable → responsive sin libs externas.
 */
export function RevenueLineChart({ months, series, currency = "$" }: RevenueLineChartProps) {
  // Sin datos → estado vacío sobrio (evita Math.max sobre [] = -Infinity y división por -1).
  const hasData =
    months.length > 0 && series.some((s) => s.points.some((p) => p > 0));

  if (!hasData) {
    return <ChartEmptyState message="Sin datos para graficar aún" />;
  }

  const W = 640;
  const H = 240;
  const PAD_L = 52;
  const PAD_R = 16;
  const PAD_T = 24;
  const PAD_B = 32;

  const allValues = series.flatMap((s) => s.points);
  const peak = Math.max(...allValues);
  // Redondeo dinámico del techo del eje Y según magnitud.
  const tickStep =
    peak >= 1_000_000 ? 20_000_000 : peak >= 1_000 ? 5_000 : 100;
  const maxY = Math.ceil(peak / tickStep) * tickStep;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const stepX = plotW / (months.length - 1);

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) => (maxY / yTicks) * i);

  const pointToXY = (value: number, index: number) => {
    const x = PAD_L + stepX * index;
    const y = PAD_T + plotH - (value / maxY) * plotH;
    return { x, y };
  };

  const formatTick = (v: number) => {
    if (v >= 1_000_000) return `${currency}${(v / 1_000_000).toFixed(0)}M`;
    if (v >= 1_000) return `${currency}${(v / 1_000).toFixed(0)}k`;
    return `${currency}${v}`;
  };

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full min-w-[560px] h-[240px]"
        role="img"
        aria-label="Gráfico de ingresos últimos 12 meses por herramienta"
      >
        {/* Rejilla horizontal */}
        {tickValues.map((t, i) => {
          const y = PAD_T + plotH - (t / maxY) * plotH;
          return (
            <g key={i}>
              <line
                x1={PAD_L}
                x2={W - PAD_R}
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray={i === 0 ? "" : "2 4"}
              />
              <text
                x={PAD_L - 8}
                y={y + 3}
                fontSize="10"
                fill="rgba(255,255,255,0.35)"
                textAnchor="end"
                fontFamily="system-ui"
              >
                {formatTick(t)}
              </text>
            </g>
          );
        })}

        {/* Rótulos de mes */}
        {months.map((m, i) => {
          const x = PAD_L + stepX * i;
          return (
            <text
              key={m}
              x={x}
              y={H - 10}
              fontSize="10"
              fill="rgba(255,255,255,0.4)"
              textAnchor="middle"
              fontFamily="system-ui"
            >
              {m}
            </text>
          );
        })}

        {/* Series */}
        {series.map((s) => {
          const path = s.points
            .map((p, i) => {
              const { x, y } = pointToXY(p, i);
              return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
            })
            .join(" ");

          // Área sutil bajo la línea (solo para series con valores > 0)
          const areaPath =
            s.points.some((p) => p > 0)
              ? `${path} L ${PAD_L + stepX * (s.points.length - 1)} ${PAD_T + plotH} L ${PAD_L} ${PAD_T + plotH} Z`
              : null;

          return (
            <g key={s.id}>
              {areaPath && (
                <path
                  d={areaPath}
                  fill={s.color}
                  opacity="0.08"
                />
              )}
              <path
                d={path}
                fill="none"
                stroke={s.color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Puntos */}
              {s.points.map((p, i) => {
                if (p === 0) return null;
                const { x, y } = pointToXY(p, i);
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={i === s.points.length - 1 ? 3.5 : 2}
                    fill={s.color}
                    stroke={i === s.points.length - 1 ? "#0F1219" : "none"}
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* Leyenda */}
      <div className="mt-3 flex flex-wrap gap-4 justify-end text-caption text-ivory/55">
        {series.map((s) => (
          <div key={s.id} className="flex items-center gap-2">
            <span
              className="inline-block w-3 h-[2px] rounded"
              style={{ background: s.color }}
            />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
