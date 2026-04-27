"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ECOSYSTEM_FEED,
  type EcosystemCategory,
  type EcosystemItem,
  categoryLabel,
} from "@/lib/noventor-mock-data";
import { isEcoSubscribed, setEcoSubscribed } from "@/lib/noventor-mock-store";
import { cn } from "@/lib/cn";

/**
 * Bloque 6 · Ecosistema Noventor
 * Feed de changelog transversal del ecosistema. Filtros por categoría y
 * por herramienta + toggle "Suscribirme a novedades" (guardado en localStorage).
 */
const CATEGORIES: Array<"all" | EcosystemCategory> = ["all", "new_tool", "improvement", "event", "note"];

export function EcosystemFeed() {
  const [filter, setFilter] = useState<"all" | EcosystemCategory>("all");
  const [subscribed, setSubscribed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<EcosystemItem | null>(null);

  useEffect(() => {
    setSubscribed(isEcoSubscribed());
    setMounted(true);
  }, []);

  const items = useMemo(() => {
    const filtered = filter === "all" ? ECOSYSTEM_FEED : ECOSYSTEM_FEED.filter((i) => i.category === filter);
    return [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  }, [filter]);

  const toggleSubscribe = () => {
    const next = !subscribed;
    setSubscribed(next);
    setEcoSubscribed(next);
  };

  const [featured, ...rest] = items;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-h2 font-bold text-ivory leading-tight">Ecosistema Noventor</h1>
        <p className="mt-2 text-body text-ivory/65 tracking-normal normal-case max-w-[680px]">
          Novedades transversales del holding: nuevas herramientas, mejoras, eventos y notas de producto.
        </p>
      </header>

      {/* Barra de filtros + suscripción */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border-soft">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtro por categoría">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            const label = cat === "all" ? "Todas" : categoryLabel(cat);
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-3 py-1.5 rounded-pill text-small font-medium transition-colors tracking-normal normal-case border",
                  active
                    ? "bg-gold/10 text-gold border-gold/30"
                    : "text-ivory/70 hover:text-gold border-transparent hover:border-gold/20"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
          <span className="text-small text-ivory/75 tracking-normal normal-case">Suscribirme a novedades</span>
          <span
            role="switch"
            aria-checked={subscribed}
            className={cn(
              "relative inline-flex h-5 w-9 rounded-pill transition-colors",
              subscribed ? "bg-gold-gradient" : "bg-obsidian border border-border-strong/60"
            )}
            onClick={toggleSubscribe}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-ivory transition-transform",
                subscribed ? "translate-x-[18px]" : "translate-x-0.5"
              )}
            />
          </span>
        </label>
      </div>

      {mounted && subscribed && (
        <div className="px-4 py-3 rounded-card bg-gold/5 border border-gold/25 text-small text-ivory/80 tracking-normal normal-case">
          Recibirás un email cuando publiquemos algo nuevo. Gestiona tu preferencia desde este mismo panel cuando quieras. <span className="text-caption text-ivory/40">(Simulación · sin envío real hasta el backend)</span>
        </div>
      )}

      {items.length === 0 ? (
        <p className="text-small text-ivory/60 tracking-normal normal-case">
          Sin novedades en esta categoría.
        </p>
      ) : (
        <div className="space-y-5">
          {/* Item destacado */}
          {featured && <FeaturedItem item={featured} onOpen={() => setSelected(featured)} />}

          {/* Grid del resto */}
          {rest.length > 0 && (
            <ul className="grid md:grid-cols-2 gap-4">
              {rest.map((item) => (
                <li key={item.id}>
                  <FeedItem item={item} onOpen={() => setSelected(item)} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {selected && <ItemDetailModal item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function CategoryChip({ category }: { category: EcosystemCategory }) {
  const color: Record<EcosystemCategory, string> = {
    new_tool: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    improvement: "bg-gold/10 text-gold border-gold/30",
    event: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    note: "bg-ivory/5 text-ivory/70 border-border-strong/50",
  };
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill text-caption font-semibold tracking-normal normal-case border",
      color[category]
    )}>
      {categoryLabel(category)}
    </span>
  );
}

function FeaturedItem({ item, onOpen }: { item: EcosystemItem; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="block w-full text-left rounded-card border border-gold/25 bg-surface-elevated overflow-hidden group hover:border-gold/50 transition-colors"
    >
      <div className="h-[2px] bg-gold-gradient" />
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <CategoryChip category={item.category} />
          <span className="text-caption text-ivory/50 tracking-normal normal-case">{formatDate(item.date)}</span>
          {item.relatedTool && (
            <span className="text-caption text-ivory/50 tracking-normal normal-case">
              · {item.relatedTool}
            </span>
          )}
        </div>
        <h2 className="text-h3 font-semibold text-ivory leading-tight mb-2 group-hover:text-gold transition-colors">
          {item.title}
        </h2>
        <p className="text-body text-ivory/70 leading-relaxed tracking-normal normal-case max-w-[720px]">
          {item.summary}
        </p>
        <p className="mt-4 text-caption text-gold font-semibold tracking-normal normal-case inline-flex items-center gap-1">
          Ver detalle <span className="group-hover:translate-x-1 transition-transform">→</span>
        </p>
      </div>
    </button>
  );
}

function FeedItem({ item, onOpen }: { item: EcosystemItem; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="block w-full h-full text-left rounded-card border border-border-soft bg-surface-elevated p-5 hover:border-gold/30 transition-colors group"
    >
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        <CategoryChip category={item.category} />
        <span className="text-caption text-ivory/50 tracking-normal normal-case">{formatDate(item.date)}</span>
      </div>
      <h3 className="text-body font-semibold text-ivory leading-tight mb-1.5 group-hover:text-gold transition-colors tracking-normal normal-case">
        {item.title}
      </h3>
      <p className="text-small text-ivory/65 leading-relaxed tracking-normal normal-case line-clamp-2">
        {item.summary}
      </p>
    </button>
  );
}

function ItemDetailModal({ item, onClose }: { item: EcosystemItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] my-auto rounded-card bg-surface-elevated border border-gold/20 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[2px] bg-gold-gradient" />
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <CategoryChip category={item.category} />
              <span className="text-caption text-ivory/50 tracking-normal normal-case">{formatDate(item.date)}</span>
              {item.relatedTool && (
                <span className="text-caption text-ivory/50 tracking-normal normal-case">
                  · {item.relatedTool}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="w-8 h-8 rounded-full border border-border-strong/50 text-ivory/70 hover:text-gold hover:border-gold/40 transition-colors flex items-center justify-center"
            >
              ×
            </button>
          </div>

          <h2 className="text-h3 font-semibold text-ivory leading-tight mb-3">{item.title}</h2>
          <p className="text-body text-ivory/75 leading-relaxed tracking-normal normal-case mb-6">
            {item.summary}
          </p>

          <p className="text-caption text-ivory/40 tracking-normal normal-case">
            El contenido completo (detalle, capturas, cambios técnicos) se integrará cuando el backend conecte con el CMS de Noventor.
          </p>
        </div>
      </div>
    </div>
  );
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
}
