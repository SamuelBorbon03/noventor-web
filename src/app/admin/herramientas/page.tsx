"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { GrowthSparkline } from "@/components/admin/GrowthSparkline";
import { HealthBar } from "@/components/admin/HealthBar";
import { aulentraTool, CURRENCY, CURRENCY_LOCALE } from "@/lib/admin-seed";

function formatMoney(n: number) {
  return `${CURRENCY} ${n.toLocaleString(CURRENCY_LOCALE)}`;
}

/**
 * Panel por producto. Aulentra es el único activo; las otras dos se muestran
 * como placeholders "en investigación" coherentes con la web pública.
 */
export default function AdminHerramientasPage() {
  const t = aulentraTool;

  // Aulentra es real, pero todavía sin métricas registradas.
  const hasGrowth = t.growth6m.length > 0;
  const growthFirst = hasGrowth ? t.growth6m[0] : 0;
  const growthLast = hasGrowth ? t.growth6m[t.growth6m.length - 1] : 0;
  const growthPct =
    hasGrowth && growthFirst > 0
      ? Math.round(((growthLast - growthFirst) / growthFirst) * 100)
      : 0;

  return (
    <AdminShell title="Herramientas">
      <div className="max-w-[1100px] space-y-8">
        {/* Intro */}
        <div>
          <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">
            Operación · Producto
          </div>
          <h2 className="text-h2 font-bold text-ivory">Estado del ecosistema.</h2>
          <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[620px]">
            Cada herramienta del holding tiene su propio tablero operativo.
            Suscripciones, ingresos, uptime y capacidad — todo en un vistazo.
          </p>
        </div>

        {/* ---------- Aulentra · ACTIVA ---------- */}
        <div className="rounded-card border border-gold/20 bg-surface-elevated/50 overflow-hidden">
          <div className="h-[2px] bg-gold-gradient" />

          {/* Header de la herramienta */}
          <div className="px-6 py-5 flex items-center justify-between flex-wrap gap-3 border-b border-border-soft/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4F46E5]/15 border border-[#4F46E5]/25 flex items-center justify-center">
                <span className="text-[#A5B4FC] text-h3 font-bold leading-none">A</span>
              </div>
              <div>
                <div className="text-h3 font-bold text-ivory leading-none">{t.name}</div>
                <div className="mt-1 text-caption text-ivory/50">Sistema operativo académico · Educación</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold px-2.5 py-1 rounded-pill bg-surface-hover text-ivory/45 border border-border-soft">
                <span className="w-1.5 h-1.5 rounded-full bg-ivory/30" />
                Sin actividad aún
              </span>
              <span className="text-caption text-ivory/40">v1 · MVP comercial</span>
            </div>
          </div>

          {/* 3 columnas de métricas top */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-soft/60">
            {/* Suscripciones */}
            <div className="px-6 py-5">
              <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">
                Suscripciones
              </div>
              <div className="text-h2 font-bold text-ivory leading-none">{t.subscriptions.active}</div>
              <div className="mt-2 text-caption text-ivory/55">activas</div>
              {t.subscriptions.active === 0 &&
              t.subscriptions.new === 0 &&
              t.subscriptions.canceled === 0 ? (
                <div className="mt-4 text-caption text-ivory/35">Sin movimientos aún</div>
              ) : (
                <div className="mt-4 flex items-center gap-5 text-caption">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-ivory/70">+{t.subscriptions.new}</span>
                    <span className="text-ivory/40">nuevas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="text-ivory/70">−{t.subscriptions.canceled}</span>
                    <span className="text-ivory/40">canceladas</span>
                  </div>
                </div>
              )}
            </div>

            {/* Ingresos */}
            <div className="px-6 py-5">
              <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">
                Ingresos mes
              </div>
              <div className="text-h2 font-bold text-ivory leading-none">
                {formatMoney(t.revenue.thisMonth)}
              </div>
              {t.revenue.thisMonth === 0 ? (
                <>
                  <div className="mt-2 text-caption text-ivory/35">Sin ingresos aún</div>
                  <div className="mt-3 text-caption text-ivory/45">
                    Proyección anual · sin datos aún
                  </div>
                </>
              ) : (
                <>
                  <div className="mt-2 text-caption">
                    <span className="text-emerald-300 font-semibold">
                      ↑ +{t.revenue.deltaPct.toFixed(1)}%
                    </span>
                    <span className="text-ivory/45"> vs mes anterior</span>
                  </div>
                  <div className="mt-3 text-caption text-ivory/55">
                    Proyección anual · {formatMoney(t.revenue.annualProjection)}
                  </div>
                </>
              )}
            </div>

            {/* Estado técnico */}
            <div className="px-6 py-5">
              <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">
                Estado técnico
              </div>
              {t.technical.uptimePct === 0 ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ivory/30" />
                    <span className="text-h2 font-bold text-ivory/70 leading-none">Sin datos</span>
                  </div>
                  <div className="mt-2 text-caption text-ivory/35">Uptime · sin datos aún</div>
                  <div className="mt-3 text-caption text-ivory/35 leading-relaxed">
                    Última incidencia · {t.technical.lastIncident}
                    <br />
                    Próx. mantenimiento · {t.technical.nextMaintenance}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-h2 font-bold text-ivory leading-none">Operativo</span>
                  </div>
                  <div className="mt-2 text-caption text-ivory/55">
                    Uptime · {t.technical.uptimePct.toFixed(2)}%
                  </div>
                  <div className="mt-3 text-caption text-ivory/45 leading-relaxed">
                    Última incidencia · {t.technical.lastIncident}
                    <br />
                    Próx. mantenimiento · {t.technical.nextMaintenance}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Crecimiento 6m + Barras de estado */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border-soft/60 divide-y md:divide-y-0 md:divide-x divide-border-soft/60">
            {/* Sparkline crecimiento */}
            <div className="px-6 py-6">
              <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-3">
                Crecimiento · últimos 6 meses
              </div>
              <GrowthSparkline points={t.growth6m} color="#4F46E5" height={80} />
              {hasGrowth ? (
                <div className="mt-3 flex items-baseline justify-between">
                  <div className="text-caption text-ivory/45">
                    De {growthFirst} → {growthLast} suscripciones
                  </div>
                  <div className="text-caption font-semibold text-emerald-300">
                    +{growthPct}%
                  </div>
                </div>
              ) : (
                <div className="mt-3 text-caption text-ivory/35">
                  La tendencia aparecerá cuando haya suscripciones registradas.
                </div>
              )}
            </div>

            {/* Health bars */}
            <div className="px-6 py-6 space-y-4">
              <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-1">
                Capacidad operativa
              </div>
              {t.health.capacityUtilization === 0 &&
              t.health.paymentsOnTime === 0 &&
              t.health.openTickets === 0 ? (
                <div className="rounded-lg border border-dashed border-border-soft/70 bg-surface/40 px-4 py-5 text-caption text-ivory/35">
                  Sin datos aún — los indicadores de capacidad aparecerán con la
                  primera institución activa.
                </div>
              ) : (
                <>
                  <HealthBar
                    label="Capacidad de licencias"
                    value={t.health.capacityUtilization}
                    displayValue={`${t.health.capacityUtilization}% utilizada`}
                    tone="ok"
                  />
                  <HealthBar
                    label="Pagos al corriente"
                    value={t.health.paymentsOnTime}
                    displayValue={`${t.health.paymentsOnTime}%`}
                    tone="ok"
                  />
                  <HealthBar
                    label="Tickets de soporte"
                    value={Math.min(100, t.health.openTickets * 20)}
                    displayValue={`${t.health.openTickets} pendientes`}
                    tone={t.health.openTickets > 5 ? "warn" : "ok"}
                  />
                </>
              )}
            </div>
          </div>
        </div>

        {/* ---------- Herramientas en investigación ---------- */}
        <div>
          <div className="text-caption uppercase tracking-[0.22em] text-ivory/45 mb-3">
            En investigación · placeholders
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="rounded-card border border-border-soft bg-surface p-5 opacity-70"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="text-small font-semibold text-ivory/55">Sector por confirmar</div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-pill bg-surface-hover text-ivory/40 border border-border-soft">
                    Investigación
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 rounded-pill bg-surface-hover w-3/4" />
                  <div className="h-2 rounded-pill bg-surface-hover w-1/2" />
                  <div className="h-2 rounded-pill bg-surface-hover w-2/3" />
                </div>
                <div className="mt-4 text-caption text-ivory/35">
                  Sin métricas disponibles — aún no hay producto activo.
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
