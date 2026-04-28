"use client";

import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { KpiCard } from "@/components/admin/KpiCard";
import { RevenueLineChart } from "@/components/admin/RevenueLineChart";
import { SubscriptionsBarChart } from "@/components/admin/SubscriptionsBarChart";
import {
  dashboardKpis,
  revenueMonths12,
  revenueSeries12m,
  subscriptions6m,
} from "@/lib/admin-seed";

/**
 * Dashboard del panel /admin — vista general del holding.
 * Sigue el wireframe aprobado: 4 KPIs + 2 gráficos (ingresos 12m, suscripciones 6m).
 */
export default function AdminDashboardPage() {
  return (
    <AdminShell title="Dashboard">
      <div className="max-w-[1100px] space-y-8">
        {/* Intro */}
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">
              Vista general · Holding
            </div>
            <p className="text-body text-ivory/60 leading-relaxed max-w-[560px]">
              Resumen ejecutivo del ecosistema Noventor. Métricas actualizadas con datos
              del mes en curso (abril 2026).
            </p>
          </div>
          <div className="text-caption text-ivory/45">
            Actualizado · hace segundos
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dashboardKpis.map((kpi) => (
            <KpiCard key={kpi.label} kpi={kpi} />
          ))}
        </div>

        {/* Gráfico · Ingresos últimos 12 meses */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/50 overflow-hidden">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="px-6 py-5 border-b border-border-soft/60 flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="text-h3 font-bold text-ivory leading-none">
                Ingresos · últimos 12 meses
              </div>
              <div className="mt-1.5 text-caption text-ivory/50">
                Línea por herramienta · tendencia compuesta del holding
              </div>
            </div>
            <div className="text-caption uppercase tracking-[0.2em] text-ivory/35">
              May 2025 → Abr 2026
            </div>
          </div>
          <div className="px-5 py-6">
            <RevenueLineChart months={revenueMonths12} series={revenueSeries12m} />
          </div>
        </div>

        {/* Gráfico · Suscripciones últimos 6 meses */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/50 overflow-hidden">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="px-6 py-5 border-b border-border-soft/60 flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="text-h3 font-bold text-ivory leading-none">
                Suscripciones · últimos 6 meses
              </div>
              <div className="mt-1.5 text-caption text-ivory/50">
                Barras apiladas · activas + nuevas · bajas anotadas debajo
              </div>
            </div>
            <div className="text-caption uppercase tracking-[0.2em] text-ivory/35">
              Nov 2025 → Abr 2026
            </div>
          </div>
          <div className="px-5 py-6">
            <SubscriptionsBarChart data={subscriptions6m} />
          </div>
        </div>

        {/* Atajos rápidos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/herramientas"
            className="group rounded-card border border-border-soft bg-surface-elevated/40 p-5 hover:border-gold/30 transition-all"
          >
            <div className="text-caption uppercase tracking-[0.2em] text-gold/80 mb-2">
              Acceso rápido
            </div>
            <div className="text-h3 font-bold text-ivory group-hover:text-gold transition-colors">
              Ver detalle de herramientas →
            </div>
            <div className="mt-2 text-small text-ivory/55">
              Aulentra · suscripciones, ingresos, estado técnico y capacidad operativa.
            </div>
          </Link>
          <Link
            href="/admin/finanzas"
            className="group rounded-card border border-border-soft bg-surface-elevated/40 p-5 hover:border-gold/30 transition-all"
          >
            <div className="text-caption uppercase tracking-[0.2em] text-gold/80 mb-2">
              Gestión financiera
            </div>
            <div className="text-h3 font-bold text-ivory group-hover:text-gold transition-colors">
              Ir a Finanzas →
            </div>
            <div className="mt-2 text-small text-ivory/55">
              Ingresos, egresos, facturación pendiente y vencimientos del mes.
            </div>
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
