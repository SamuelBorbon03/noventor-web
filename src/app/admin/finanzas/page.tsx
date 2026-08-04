import { AdminShell } from "@/components/admin/AdminShell";
import { FinanzasClient } from "@/components/admin/FinanzasClient";
import { getIngresos } from "@/lib/db";

// Siempre fresco: lee los ingresos en cada visita.
export const dynamic = "force-dynamic";

/**
 * Finanzas — server component. Lee los ingresos reales (Sección A) desde la
 * base de datos, detrás del guardia de /admin, y los entrega a la UI. La
 * Sección B (matrículas de Aulentra) se conectará por webhook en la Fase 2.
 */
export default async function AdminFinanzasPage() {
  const ingresos = await getIngresos();
  return (
    <AdminShell title="Finanzas">
      <FinanzasClient ingresos={ingresos} />
    </AdminShell>
  );
}
