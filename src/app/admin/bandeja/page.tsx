import { AdminShell } from "@/components/admin/AdminShell";
import { BandejaClient } from "@/components/admin/BandejaClient";
import { getLeads } from "@/lib/db";

// Siempre fresco: lee los mensajes en cada visita (no se cachea).
export const dynamic = "force-dynamic";

/**
 * Bandeja del panel. Server component: lee los mensajes en el SERVIDOR (detrás
 * del guardia de /admin) y entrega a la UI solo lo que se muestra. Los datos
 * nunca quedan en archivos públicos del navegador.
 */
export default async function AdminBandejaPage() {
  const leads = await getLeads();
  return (
    <AdminShell title="Bandeja">
      <BandejaClient leads={leads} />
    </AdminShell>
  );
}
