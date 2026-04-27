import type { SubscriptionMonth } from "@/lib/admin-seed";

interface SubscriptionsBarChartProps {
  data: SubscriptionMonth[];
}

/**
 * SubscriptionsBarChart — barras apiladas por mes mostrando altas / bajas
 * sobre la base de suscripciones activas. SVG inline sin deps.
 *
 * Cada barra = mes. Dos partes visibles:
 *  - Activas (base): representa el stock al cierre
 *  - Altas del mes (verde) stacked encima
 *  - Bajas del mes (ámbar) anotadas debajo como contrapunto
 */
export function SubscriptionsBarChart({ data }: SubscriptionsBarChartProps) {
  const W = 640;
  const H = 260;
  const PAD_L = 40;
  const PAD_R = 16;
  const PAD_T = 24;
  const PAD_B = 56;

  const maxActive = Math.max(...data.map((d) => d.activas + d.nuevas));
  const maxY = Math.ceil(maxActive / 50) * 50;

  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const barSlot = plotW / data.length;
  const barW = Math.min(44, barSlot * 0.6);

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) => (maxY / yTicks) * i);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-[260px]"
        role="img"
        aria-label="Gráfico de suscripciones últimos 6 meses"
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
                {t}
              </text>
            </g>
          );
        })}

        {/* Barras */}
        {data.map((d, i) => {
          const cx = PAD_L + barSlot * i + barSlot / 2;
          const total = d.activas + d.nuevas;
          const baseH = (d.activas / maxY) * plotH;
          const newH = (d.nuevas / maxY) * plotH;

          const yTop = PAD_T + plotH - baseH - newH;
          const yMid = PAD_T + plotH - baseH;

          return (
            <g key={d.label}>
              {/* Activas (base) */}
              <rect
                x={cx - barW / 2}
                y={yMid}
                width={barW}
                height={baseH}
                fill="#4F46E5"
                opacity="0.65"
                rx={2}
              />
              {/* Nuevas (arriba) */}
              <rect
                x={cx - barW / 2}
                y={yTop}
                width={barW}
                height={newH}
                fill="#10B981"
                rx={2}
              />
              {/* Total etiqueta */}
              <text
                x={cx}
                y={yTop - 6}
                fontSize="10"
                fill="rgba(255,255,255,0.7)"
                textAnchor="middle"
                fontFamily="system-ui"
                fontWeight="600"
              >
                {total}
              </text>
              {/* Mes */}
              <text
                x={cx}
                y={H - 30}
                fontSize="11"
                fill="rgba(255,255,255,0.55)"
                textAnchor="middle"
                fontFamily="system-ui"
                fontWeight="500"
              >
                {d.label}
              </text>
              {/* Canceladas (anotación debajo) */}
              <text
                x={cx}
                y={H - 14}
                fontSize="9"
                fill="#F59E0B"
                textAnchor="middle"
                fontFamily="system-ui"
              >
                −{d.canceladas}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Leyenda */}
      <div className="mt-3 flex flex-wrap gap-5 justify-end text-caption text-ivory/55">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#4F46E5]/70" />
          <span>Activas</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#10B981]" />
          <span>Nuevas</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#F59E0B]" />
          <span>Canceladas</span>
        </div>
      </div>
    </div>
  );
}
