import { cn } from "@/lib/cn";
import type { DashboardKpi } from "@/lib/admin-seed";

interface KpiCardProps {
  kpi: DashboardKpi;
}

const trendSymbol: Record<DashboardKpi["trend"], string> = {
  up: "↑",
  down: "↓",
  flat: "→",
};

/**
 * KpiCard — tarjeta KPI del Dashboard con tipografía institucional.
 * Mantiene la estética dark premium (borde gold/15 + barra gradiente sutil)
 * alineada con el resto del panel.
 */
export function KpiCard({ kpi }: KpiCardProps) {
  const deltaClass =
    kpi.trend === "up"
      ? "text-emerald-400/90"
      : kpi.trend === "down"
      ? "text-amber-400/90"
      : "text-ivory/50";

  return (
    <div className="relative rounded-card border border-border-soft bg-surface-elevated/60 overflow-hidden group hover:border-gold/25 transition-colors">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="px-5 py-5">
        <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">
          {kpi.label}
        </div>
        <div className="flex items-baseline gap-2">
          <div className="text-h2 font-bold text-ivory leading-none">{kpi.value}</div>
        </div>
        {kpi.delta && (
          <div className={cn("mt-3 text-caption font-medium flex items-center gap-1.5", deltaClass)}>
            <span>{trendSymbol[kpi.trend]}</span>
            <span>{kpi.delta}</span>
          </div>
        )}
        <div className="mt-2 text-[11px] text-ivory/40 leading-snug">
          {kpi.hint}
        </div>
      </div>
    </div>
  );
}
