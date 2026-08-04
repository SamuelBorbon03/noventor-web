"use client";

import { useState, useMemo } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { cn } from "@/lib/cn";
import { institutionalDocs, type DocCategory } from "@/lib/admin-seed";

const categoryLabel: Record<DocCategory, string> = {
  brand: "Brand",
  producto: "Producto",
  legal: "Legal",
  operacion: "Operación",
};

const categoryStyle: Record<DocCategory, string> = {
  brand: "bg-gold/10 text-gold border-gold/25",
  producto: "bg-indigo-400/10 text-indigo-300 border-indigo-400/25",
  legal: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  operacion: "bg-ivory/8 text-ivory/65 border-ivory/15",
};

function formatSize(kb: number) {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

export default function AdminDocumentosPage() {
  const [filter, setFilter] = useState<DocCategory | "all">("all");

  const filtered = useMemo(() => {
    if (filter === "all") return institutionalDocs;
    return institutionalDocs.filter((d) => d.category === filter);
  }, [filter]);

  const totalSize = useMemo(() => institutionalDocs.reduce((s, d) => s + d.sizeKb, 0), []);

  const lastUpdated = useMemo(() => {
    if (institutionalDocs.length === 0) return null;
    return institutionalDocs.reduce((latest, d) => (d.updatedAt > latest ? d.updatedAt : latest), institutionalDocs[0].updatedAt);
  }, []);

  const isEmpty = institutionalDocs.length === 0;

  return (
    <AdminShell title="Documentos">
      <div className="max-w-[1100px] space-y-6">
        {/* Intro */}
        <div>
          <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Catálogo institucional</div>
          <h2 className="text-h2 font-bold text-ivory">Documentación del holding.</h2>
          <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[640px]">
            Brand kits, manuales de marca, contratos firmados y documentos operativos.
            Archivos PDF regenerables desde la carpeta <code className="font-mono text-gold/70">GENERADOR DE PDF</code>.
          </p>
        </div>

        {/* Resumen */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResumeCard label="Documentos totales" value={`${institutionalDocs.length}`} hint="Brand · producto · legal · ops" />
          <ResumeCard label="Espacio ocupado" value={isEmpty ? "0 KB" : formatSize(totalSize)} hint="Estimado local" />
          <ResumeCard label="Última actualización" value={lastUpdated ? formatDate(lastUpdated) : "Sin datos"} hint={lastUpdated ? "Documento más reciente" : "Aún no hay documentos"} />
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-caption text-ivory/55 mr-2">Categoría:</span>
          {(["all", "brand", "producto", "legal", "operacion"] as const).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat as DocCategory | "all")}
                className={cn(
                  "text-caption px-3 py-1.5 rounded-md border transition-colors",
                  active
                    ? "bg-gold/10 text-gold border-gold/30"
                    : "bg-surface text-ivory/55 border-border-soft hover:text-ivory hover:border-border-strong"
                )}
              >
                {cat === "all" ? "Todos" : categoryLabel[cat as DocCategory]}
              </button>
            );
          })}
        </div>

        {/* Tabla */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/50 overflow-hidden">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-small">
              <thead>
                <tr className="text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                  <th className="text-left font-semibold px-4 py-3">Documento</th>
                  <th className="text-left font-semibold px-4 py-3">Categoría</th>
                  <th className="text-left font-semibold px-4 py-3">Versión</th>
                  <th className="text-left font-semibold px-4 py-3">Actualizado</th>
                  <th className="text-right font-semibold px-4 py-3">Tamaño</th>
                  <th className="text-center font-semibold px-4 py-3">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft/50">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-16">
                      <div className="flex flex-col items-center justify-center text-center">
                        <svg
                          width="40"
                          height="40"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-gold/55 mb-4"
                          aria-hidden="true"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                        </svg>
                        <p className="text-body text-ivory/70 font-medium">
                          {institutionalDocs.length === 0
                            ? "Aún no hay documentos cargados."
                            : "No hay documentos en esta categoría."}
                        </p>
                        <p className="mt-1.5 text-caption text-ivory/45 max-w-[340px] leading-relaxed">
                          {institutionalDocs.length === 0
                            ? "Aparecerán aquí cuando subas el primero."
                            : "Prueba con otra categoría o selecciona «Todos»."}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
                {filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-surface-elevated/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="text-ivory font-semibold leading-tight">{d.title}</div>
                      <div className="text-caption text-ivory/50 mt-0.5">{d.description}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", categoryStyle[d.category])}>
                        {categoryLabel[d.category]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ivory/65 whitespace-nowrap">{d.version}</td>
                    <td className="px-4 py-3 text-ivory/55 whitespace-nowrap">{formatDate(d.updatedAt)}</td>
                    <td className="px-4 py-3 text-right text-ivory/60 tabular-nums whitespace-nowrap">{formatSize(d.sizeKb)}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        className="text-caption text-gold hover:text-gold-deep transition-colors"
                        title="Disponible cuando se conecte el backend"
                      >
                        Abrir →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-caption text-ivory/40 leading-relaxed">
          Los enlaces a los PDFs reales se activan cuando el panel tenga acceso al almacenamiento (S3 / Supabase Storage).
          Hasta entonces, los PDFs se regeneran manualmente con los scripts Node del brand kit.
        </p>
      </div>
    </AdminShell>
  );
}

function ResumeCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-card border border-border-soft bg-surface-elevated/60 px-5 py-4">
      <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-1.5">{label}</div>
      <div className="text-h3 font-bold text-ivory leading-none">{value}</div>
      <div className="mt-1 text-caption text-ivory/45">{hint}</div>
    </div>
  );
}
