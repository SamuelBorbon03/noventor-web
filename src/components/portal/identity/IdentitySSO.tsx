"use client";

import { type NoventorSession } from "@/lib/noventor-auth";
import { type SSOIntegration, ssoStatusLabel } from "@/lib/noventor-mock-data";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

/**
 * 3.3 · SSO e integraciones de identidad.
 * Los botones de configuración quedan deshabilitados con "pronto" porque
 * el flujo OAuth real requiere backend (redirección de autorización,
 * almacenamiento seguro de tokens, sincronización de usuarios).
 */
export function IdentitySSO({ session }: Props) {
  const integrations = session.organization.ssoIntegrations ?? [];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-h3 font-semibold text-ivory leading-tight">SSO e integraciones de identidad</h2>
        <p className="mt-1 text-small text-ivory/60 tracking-normal normal-case max-w-[680px]">
          Conecta el proveedor de identidad de tu organización para autenticar automáticamente a sus miembros en el ecosistema Noventor.
        </p>
      </div>

      <ul className="space-y-4">
        {integrations.map((sso) => (
          <IntegrationRow key={sso.provider} integration={sso} />
        ))}
      </ul>

      <div className="rounded-card border border-border-soft bg-obsidian/40 p-5">
        <p className="text-caption uppercase tracking-[0.18em] text-gold/80 mb-2">¿Por qué está "pronto"?</p>
        <p className="text-small text-ivory/70 leading-relaxed tracking-normal normal-case">
          El flujo OAuth real requiere que el backend de Noventor reciba los tokens del proveedor de identidad, los almacene de forma segura y sincronice los usuarios. Esa parte llega con la Fase 2 del desarrollo. Hasta entonces, la UI muestra el estado actual documentado por Noventor pero no ejecuta configuraciones nuevas.
        </p>
      </div>
    </div>
  );
}

function IntegrationRow({ integration }: { integration: SSOIntegration }) {
  const isConnected = integration.status === "connected";
  const isError = integration.status === "error";

  const statusChip = isConnected
    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
    : isError
    ? "text-red-300 bg-red-500/10 border-red-500/30"
    : "text-ivory/60 bg-ivory/5 border-border-strong/40";

  return (
    <li className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
      <div className="p-5 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0 flex-1">
          <ProviderIcon provider={integration.provider} />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap mb-1">
              <p className="text-body font-semibold text-ivory tracking-normal normal-case">{integration.name}</p>
              <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-pill border text-caption font-semibold tracking-normal normal-case", statusChip)}>
                <span className={cn("w-1.5 h-1.5 rounded-full", isConnected ? "bg-emerald-400" : isError ? "bg-red-400" : "bg-ivory/60")} />
                {ssoStatusLabel(integration.status)}
              </span>
            </div>
            {isConnected && integration.tenant && (
              <p className="text-small text-ivory/65 tracking-normal normal-case">
                Tenant: <strong className="text-ivory">{integration.tenant}</strong>
                {integration.syncedUsers !== undefined && (
                  <> · {integration.syncedUsers} usuarios sincronizados</>
                )}
              </p>
            )}
            {isConnected && integration.lastSyncDate && (
              <p className="text-caption text-ivory/45 tracking-normal normal-case mt-0.5">
                Última sincronización: {integration.lastSyncDate}
              </p>
            )}
            {!isConnected && !isError && (
              <p className="text-small text-ivory/60 tracking-normal normal-case">Aún no configurado.</p>
            )}
            {isError && (
              <p className="text-small text-red-300/90 tracking-normal normal-case">
                Revisa la conexión con tu proveedor de identidad. Puede deberse a un cambio reciente en los permisos.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {isConnected ? (
            <>
              <button
                type="button"
                disabled
                title="Disponible pronto (requiere backend)"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] border border-border-strong/50 text-ivory/60 text-caption font-semibold tracking-normal normal-case cursor-not-allowed"
              >
                Reconfigurar <span className="text-ivory/40">· pronto</span>
              </button>
              <button
                type="button"
                disabled
                title="Disponible pronto (requiere backend)"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] border border-red-500/30 text-red-300/80 text-caption font-semibold tracking-normal normal-case cursor-not-allowed"
              >
                Desconectar · pronto
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled
              title="Disponible pronto (requiere backend OAuth)"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-gold/10 border border-gold/25 text-gold/70 text-caption font-semibold tracking-normal normal-case cursor-not-allowed"
            >
              Configurar <span className="text-gold/40">· pronto</span>
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

function ProviderIcon({ provider }: { provider: "google" | "microsoft" | "saml" }) {
  const base = "w-10 h-10 rounded-[8px] border border-border-strong/40 flex items-center justify-center shrink-0 text-ivory";
  if (provider === "google") {
    return (
      <div className={cn(base, "bg-obsidian")}>
        <svg width="22" height="22" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.6 6.1 29 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16.1 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.6 6.1 29 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 44c5 0 9.5-1.9 12.9-5l-6-4.9c-1.9 1.3-4.3 2.1-6.9 2.1-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
          <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.7 2.1-2 4-3.7 5.3l6 4.9c-.4.3 6.5-4.7 6.5-14.2 0-1.3-.1-2.6-.5-3.9z"/>
        </svg>
      </div>
    );
  }
  if (provider === "microsoft") {
    return (
      <div className={cn(base, "bg-obsidian")}>
        <svg width="22" height="22" viewBox="0 0 22 22">
          <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
          <rect x="12" y="1" width="9" height="9" fill="#7FBA00"/>
          <rect x="1" y="12" width="9" height="9" fill="#00A4EF"/>
          <rect x="12" y="12" width="9" height="9" fill="#FFB900"/>
        </svg>
      </div>
    );
  }
  return (
    <div className={cn(base, "bg-obsidian text-gold font-mono font-bold text-small")}>SAML</div>
  );
}
