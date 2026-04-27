"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminAvatar } from "@/components/admin/AdminAvatar";
import { cn } from "@/lib/cn";
import { loadAdminSession, type AdminSession, ADMIN_PROFILES } from "@/lib/admin-auth";
import { featureFlagsStatus, notificationChannels } from "@/lib/admin-seed";

const scopeLabel: Record<string, string> = {
  publico: "Sitio público",
  admin: "Panel admin",
  aulentra: "Aulentra",
};

const scopeStyle: Record<string, string> = {
  publico: "bg-sky-400/10 text-sky-300 border-sky-400/25",
  admin: "bg-gold/10 text-gold border-gold/25",
  aulentra: "bg-indigo-400/10 text-indigo-300 border-indigo-400/25",
};

export default function AdminConfiguracionPage() {
  const [session, setSession] = useState<AdminSession | null>(null);

  useEffect(() => {
    setSession(loadAdminSession());
  }, []);

  return (
    <AdminShell title="Configuración">
      <div className="max-w-[1000px] space-y-8">
        {/* Intro */}
        <div>
          <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Perfil · Preferencias</div>
          <h2 className="text-h2 font-bold text-ivory">Configuración del panel.</h2>
          <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[640px]">
            Perfil de fundador, canales de notificación y feature flags activos en el ecosistema.
          </p>
        </div>

        {/* Mi perfil */}
        <Section title="Mi perfil" subtitle="Información que aparece en el panel al ingresar">
          {session ? (
            <div className="px-5 py-5 flex items-center gap-5">
              <AdminAvatar profile={session.profile} size="xl" />
              <div className="flex-1">
                <div className="text-h3 font-bold text-ivory">{session.profile.name}</div>
                <div className="text-small text-ivory/60 mt-1">{session.profile.role} · Noventor Holding</div>
                <div className="text-caption text-ivory/45 mt-0.5 font-mono">{session.profile.email}</div>
                <div className="mt-3 text-caption text-ivory/40">
                  Sesión iniciada · {new Date(session.loggedInAt).toLocaleString("es-ES")}
                </div>
              </div>
              <button
                className="text-caption text-ivory/50 hover:text-ivory/80 border border-border-soft hover:border-gold/30 px-3 py-1.5 rounded-md transition-colors"
                title="Disponible cuando se cablee backend"
              >
                Editar perfil
              </button>
            </div>
          ) : (
            <div className="px-5 py-6 text-caption text-ivory/40">Cargando perfil…</div>
          )}
        </Section>

        {/* Fundadores del holding */}
        <Section title="Fundadores del holding" subtitle="Cuentas con acceso al panel">
          <div className="px-5 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ADMIN_PROFILES.map((p) => (
              <div
                key={p.email}
                className="rounded-card border border-border-soft bg-surface p-4 flex items-center gap-4"
              >
                <AdminAvatar profile={p} size="lg" />
                <div className="min-w-0">
                  <div className="text-small font-semibold text-ivory truncate">{p.name}</div>
                  <div className="text-caption text-ivory/55">{p.role}</div>
                  <div className="text-caption text-ivory/40 font-mono truncate">{p.email}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Canales de notificación */}
        <Section title="Canales de notificación" subtitle="A dónde llegan las alertas del ecosistema">
          <ul className="divide-y divide-border-soft/50">
            {notificationChannels.map((c) => (
              <li key={c.address} className="px-5 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-small font-semibold text-ivory">{c.label}</div>
                  <div className="text-caption text-ivory/55 font-mono">{c.address}</div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {c.events.map((ev) => (
                      <span
                        key={ev}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-surface-hover text-ivory/55 border border-border-soft"
                      >
                        {ev}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <span
                    className={cn(
                      "text-[10px] font-semibold px-2 py-0.5 rounded-pill border",
                      c.active
                        ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/25"
                        : "bg-ivory/5 text-ivory/40 border-ivory/10"
                    )}
                  >
                    {c.active ? "Activo" : "Inactivo"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Feature flags */}
        <Section title="Feature flags del ecosistema" subtitle="Estado de las banderas que controlan qué se expone y qué se mantiene apagado">
          <ul className="divide-y divide-border-soft/50">
            {featureFlagsStatus.map((f) => (
              <li key={f.key} className="px-5 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-small font-semibold text-ivory font-mono">{f.key}</span>
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", scopeStyle[f.scope])}>
                        {scopeLabel[f.scope]}
                      </span>
                    </div>
                    <div className="text-small text-ivory/65">{f.label}</div>
                    <div className="text-caption text-ivory/45 mt-1 leading-relaxed">{f.description}</div>
                  </div>
                  <div className="flex-shrink-0">
                    <span
                      className={cn(
                        "text-[10px] font-semibold px-2.5 py-1 rounded-pill border",
                        f.enabled
                          ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/25"
                          : "bg-rose-400/10 text-rose-300 border-rose-400/25"
                      )}
                    >
                      {f.enabled ? "ON" : "OFF"}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-5 py-3 border-t border-border-soft/50 text-caption text-ivory/45 leading-relaxed">
            Los flags son de solo lectura por ahora. Al habilitar backend, este panel permitirá alternarlos en caliente.
          </div>
        </Section>

        {/* Información del panel */}
        <Section title="Información del panel" subtitle="Versión y estado operativo">
          <div className="px-5 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InfoItem label="Versión" value="Panel v0.1" />
            <InfoItem label="Entorno" value="Desarrollo local" />
            <InfoItem label="Datos" value="Mock (localStorage)" />
          </div>
        </Section>
      </div>
    </AdminShell>
  );
}

/* ---------- helpers ---------- */

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-border-soft bg-surface-elevated/50 overflow-hidden">
      <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="px-5 py-4 border-b border-border-soft/60">
        <div className="text-h3 font-bold text-ivory leading-none">{title}</div>
        {subtitle && <div className="mt-1 text-caption text-ivory/50">{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-1">{label}</div>
      <div className="text-small text-ivory font-semibold">{value}</div>
    </div>
  );
}
