import { cn } from "@/lib/cn";

interface HealthBarProps {
  label: string;
  value: number;        // 0-100
  displayValue: string;
  tone?: "ok" | "warn" | "danger";
}

/**
 * HealthBar — barra horizontal de estado usada en la sección Herramientas.
 * Muestra porcentaje de utilización con tono adaptativo.
 */
export function HealthBar({ label, value, displayValue, tone = "ok" }: HealthBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const toneBar =
    tone === "danger"
      ? "bg-rose-400"
      : tone === "warn"
      ? "bg-amber-400"
      : "bg-emerald-400";
  const toneValue =
    tone === "danger" ? "text-rose-300" : tone === "warn" ? "text-amber-300" : "text-emerald-300";

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-small text-ivory/65">{label}</span>
        <span className={cn("text-small font-semibold tabular-nums", toneValue)}>{displayValue}</span>
      </div>
      <div className="h-1.5 rounded-pill bg-surface overflow-hidden">
        <div
          className={cn("h-full rounded-pill transition-all", toneBar)}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
