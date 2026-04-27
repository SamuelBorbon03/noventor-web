"use client";

import { useEffect, useState } from "react";
import { type NoventorSession } from "@/lib/noventor-auth";
import { loadDomains, saveDomains, isValidDomain } from "@/lib/noventor-mock-store";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

/**
 * 3.4 · Dominios permitidos para autenticación corporativa.
 * Añadir / eliminar dominios con validación (rechaza proveedores personales).
 * Persistencia en localStorage.
 */
export function IdentityDomains({ session }: Props) {
  const orgId = session.organization.id;
  const seedDomains = session.organization.allowedDomains ?? [];
  const [domains, setDomains] = useState<string[]>(() => seedDomains);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [toRemove, setToRemove] = useState<string | null>(null);

  useEffect(() => {
    setDomains(loadDomains(orgId, seedDomains));
  }, [orgId, seedDomains]);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const d = input.trim().toLowerCase().replace(/^@/, "");
    if (!d) { setError("Ingresa un dominio."); return; }
    if (!isValidDomain(d)) { setError("Dominio inválido o personal. Usa un dominio corporativo."); return; }
    if (domains.includes(d)) { setError("Este dominio ya está en la lista."); return; }
    const next = [...domains, d];
    setDomains(next);
    saveDomains(orgId, next);
    setInput("");
    setError(null);
  };

  const confirmRemove = (d: string) => setToRemove(d);

  const doRemove = () => {
    if (!toRemove) return;
    const next = domains.filter((x) => x !== toRemove);
    setDomains(next);
    saveDomains(orgId, next);
    setToRemove(null);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-h3 font-semibold text-ivory leading-tight">Dominios permitidos</h2>
        <p className="mt-1 text-small text-ivory/60 tracking-normal normal-case max-w-[680px]">
          Solo los correos que terminen en uno de estos dominios podrán autenticarse como miembros de tu organización. Los dominios personales (gmail, hotmail, etc.) están bloqueados por diseño.
        </p>
      </div>

      {/* Formulario de añadir */}
      <form onSubmit={add} className="flex flex-wrap items-start gap-3 rounded-card border border-border-soft bg-surface-elevated p-4">
        <div className="flex-1 min-w-[240px]">
          <label htmlFor="dom-input" className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-1.5">Añadir dominio</label>
          <input
            id="dom-input"
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(null); }}
            placeholder="subdominio.tu-organizacion.com"
            className="block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-small focus:outline-none focus:ring-1 focus:ring-gold/60 focus:border-gold/50 tracking-normal normal-case font-mono"
          />
          {error && <p className="mt-2 text-caption text-red-300 tracking-normal normal-case">{error}</p>}
        </div>
        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide hover:brightness-105 transition"
        >
          + Añadir
        </button>
      </form>

      {/* Lista de dominios */}
      <div className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
        {domains.length === 0 ? (
          <div className="p-8 text-center text-small text-ivory/60 tracking-normal normal-case">
            Aún no hay dominios autorizados.
          </div>
        ) : (
          <ul className="divide-y divide-border-soft">
            {domains.map((d) => (
              <li key={d} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-obsidian border border-gold/25 text-gold text-caption font-mono shrink-0">@</span>
                  <span className="text-small text-ivory font-mono tracking-normal normal-case truncate">{d}</span>
                </div>
                <button
                  type="button"
                  onClick={() => confirmRemove(d)}
                  disabled={domains.length === 1}
                  title={domains.length === 1 ? "Debe quedar al menos un dominio" : "Eliminar dominio"}
                  className="text-caption font-medium text-red-400/80 hover:text-red-300 disabled:opacity-40 disabled:cursor-not-allowed tracking-normal normal-case"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Confirmación modal */}
      {toRemove && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar eliminación"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-sm"
          onClick={() => setToRemove(null)}
        >
          <div
            className="w-full max-w-[420px] rounded-card bg-surface-elevated border border-red-500/30 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[2px] bg-red-500" />
            <div className="p-6">
              <h3 className="text-body-l font-semibold text-ivory mb-1">¿Eliminar dominio?</h3>
              <p className="text-small text-ivory/65 tracking-normal normal-case mb-5">
                Los usuarios con correos en <span className="font-mono text-gold">{toRemove}</span> dejarán de poder autenticarse en este portal.
              </p>
              <div className="flex items-center gap-3 justify-end">
                <button type="button" onClick={() => setToRemove(null)} className="px-4 py-2 text-small text-ivory/70 hover:text-ivory tracking-normal normal-case">
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={doRemove}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-red-500/20 border border-red-500/40 text-red-300 text-small font-semibold tracking-wide hover:bg-red-500/30 transition"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
