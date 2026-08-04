"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { AdminAvatar } from "@/components/admin/AdminAvatar";
import { cn } from "@/lib/cn";
import { ADMIN_PROFILES } from "@/lib/admin-auth";
import { useAdminProfile } from "@/components/admin/AdminSessionProvider";
import { featureFlagsStatus, notificationChannels } from "@/lib/admin-seed";
import Image from "next/image";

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
  const profile = useAdminProfile();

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
          {profile ? (
            <div className="px-5 py-5 flex items-center gap-5">
              <AdminAvatar profile={profile} size="xl" />
              <div className="flex-1">
                <div className="text-h3 font-bold text-ivory">{profile.name}</div>
                <div className="text-small text-ivory/60 mt-1">{profile.role} · Noventor Holding</div>
                <div className="text-caption text-ivory/45 mt-0.5 font-mono">{profile.email}</div>
                <div className="mt-3 text-caption text-ivory/40">
                  Sesión activa · cuenta de fundador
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
          {notificationChannels.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <div className="text-small text-ivory/60">Sin canales de notificación configurados.</div>
              <div className="mt-1 text-caption text-ivory/40">Los canales aparecerán aquí cuando se conecten.</div>
            </div>
          ) : (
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
          )}
        </Section>

        {/* Feature flags */}
        <Section title="Feature flags del ecosistema" subtitle="Estado de las banderas que controlan qué se expone y qué se mantiene apagado">
          {featureFlagsStatus.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <div className="text-small text-ivory/60">Sin flags configurados todavía.</div>
              <div className="mt-1 text-caption text-ivory/40">Las banderas del ecosistema aparecerán aquí al definirse.</div>
            </div>
          ) : (
          <>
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
          </>
          )}
        </Section>

        {/* Identidad institucional */}
        <div className="relative rounded-card border border-gold/20 bg-surface-elevated/60 overflow-hidden">
          <div className="h-[2px] bg-gold-gradient" />
          <div className="absolute -top-12 -right-10 w-44 h-44 rounded-full bg-gold/[0.05] blur-3xl pointer-events-none" />
          <div className="relative px-6 py-7 flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-obsidian border border-gold/25 flex items-center justify-center shadow-[0_0_30px_rgba(216,194,156,0.18)] flex-shrink-0">
              <Image
                src="/brand/noventor_isotipo_transparent.png"
                alt="Noventor"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.32em] text-gold/70 mb-2">Holding tecnológico</div>
              <div className="font-serif text-[28px] leading-none text-ivory">
                Noventor <span className="bg-gold-gradient bg-clip-text text-transparent">S.A.S</span>
              </div>
              <div className="mt-2.5 text-caption text-ivory/40 font-mono tracking-wide">
                NIT 902.077.895-8 · Bogotá D.C., Colombia
              </div>
            </div>
          </div>
        </div>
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

