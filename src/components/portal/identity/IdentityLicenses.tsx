"use client";

import { useEffect, useState } from "react";
import { type NoventorSession } from "@/lib/noventor-auth";
import { type PortalUser } from "@/lib/noventor-mock-data";
import { loadUsers, toggleUserLicense } from "@/lib/noventor-mock-store";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

/**
 * 3.2 · Asignación de licencias — matriz usuarios × herramientas.
 * Checkbox por celda. Contador por herramienta. Toast si se excede total contratado.
 */
export function IdentityLicenses({ session }: Props) {
  const orgId = session.organization.id;
  const tools = session.organization.tools ?? [];
  const seedUsers = session.organization.portalUsers ?? [];
  const [users, setUsers] = useState<PortalUser[]>(() => seedUsers);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    setUsers(loadUsers(orgId, seedUsers));
  }, [orgId, seedUsers]);

  const countUsed = (toolId: string) => users.filter((u) => u.licensedTools.includes(toolId) && u.status !== "deactivated").length;

  const handleToggle = (email: string, toolId: string) => {
    const user = users.find((u) => u.email === email);
    if (!user) return;
    const willAdd = !user.licensedTools.includes(toolId);
    if (willAdd) {
      const tool = tools.find((t) => t.id === toolId);
      if (tool && countUsed(toolId) >= tool.licensesTotal) {
        setToastMsg(`No hay licencias disponibles de ${tool.name}. Amplía el plan desde Contrato.`);
        setTimeout(() => setToastMsg(null), 3500);
        return;
      }
    }
    setUsers(toggleUserLicense(orgId, users, email, toolId));
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-h3 font-semibold text-ivory leading-tight">Asignación de licencias</h2>
        <p className="mt-1 text-small text-ivory/60 tracking-normal normal-case max-w-[680px]">
          Controla qué usuario tiene licencia de cada herramienta. Los contadores reflejan licencias consumidas sobre las contratadas.
        </p>
      </div>

      {/* Contadores por herramienta */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((t) => {
          const used = countUsed(t.id);
          const pct = Math.round((used / t.licensesTotal) * 100);
          const nearLimit = used / t.licensesTotal >= 0.9;
          return (
            <div key={t.id} className="rounded-card border border-border-soft bg-surface-elevated p-5">
              <p className="text-caption uppercase tracking-[0.16em] text-gold/80 mb-1">{t.name}</p>
              <p className="text-body-l text-ivory font-semibold mb-3">
                <span className={cn(nearLimit && "text-amber-300")}>{used}</span>
                <span className="text-ivory/40"> / {t.licensesTotal}</span>
              </p>
              <div className="w-full h-1.5 rounded-pill bg-obsidian/60 border border-border-soft overflow-hidden">
                <div className={cn("h-full transition-[width] duration-300", nearLimit ? "bg-amber-400" : "bg-gold-gradient")} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Matriz */}
      <div className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-small">
            <thead className="border-b border-border-soft bg-obsidian/40">
              <tr>
                <th className="px-5 py-3 text-left text-caption uppercase tracking-[0.16em] text-ivory/55 font-semibold">Usuario</th>
                {tools.map((t) => (
                  <th key={t.id} className="px-5 py-3 text-center text-caption uppercase tracking-[0.16em] text-ivory/55 font-semibold">{t.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.email} className="border-b border-border-soft last:border-b-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-obsidian border border-gold/30 flex items-center justify-center text-gold text-caption font-semibold shrink-0">
                        {user.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-small text-ivory leading-tight truncate tracking-normal normal-case">{user.name}</p>
                        <p className="text-caption text-ivory/50 leading-tight truncate tracking-normal normal-case">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  {tools.map((t) => {
                    const has = user.licensedTools.includes(t.id);
                    const isInactive = user.status === "deactivated";
                    return (
                      <td key={t.id} className="px-5 py-3 text-center">
                        <label className={cn("inline-flex items-center justify-center", isInactive && "opacity-40 cursor-not-allowed")}>
                          <input
                            type="checkbox"
                            checked={has}
                            disabled={isInactive}
                            onChange={() => handleToggle(user.email, t.id)}
                            className="accent-gold w-4 h-4"
                          />
                        </label>
                      </td>
                    );
                  })}
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={1 + tools.length} className="px-5 py-12 text-center text-small text-ivory/50 tracking-normal normal-case">
                    No hay usuarios para asignar licencias. Añade uno desde la pestaña Usuarios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 max-w-sm px-4 py-3 rounded-card bg-red-500/10 border border-red-500/40 text-small text-red-200 tracking-normal normal-case shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
