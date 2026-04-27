/**
 * Lógica mock de autenticación Noventor — compartida entre desktop (PortalEmpresarial)
 * y mobile (MobileNav). Es solo simulación visual; Fase 2 la reemplaza por Auth.js + Supabase.
 */

import {
  type Organization,
  type NoventorRole,
  resolveSeedByEmail,
  resolveUserOverride,
  userInitials,
} from "./noventor-mock-data";

// Dominios personales que NO están autorizados en el whitelist corporativo.
// En la realidad, el whitelist lo administra Noventor por organización.
const UNAUTHORIZED_DOMAINS = [
  "gmail.com",
  "hotmail.com",
  "yahoo.com",
  "outlook.com",
  "icloud.com",
  "live.com",
  "aol.com",
  "protonmail.com",
];

export interface AuthenticatedUser {
  name: string;
  email: string;
  org: string;
}

/**
 * Sesión extendida usada por el Portal Empresarial post-login.
 * Es lo que se persiste en localStorage para mantener sesión entre recargas
 * y para que el layout del portal pueda leer el contexto completo.
 */
export interface NoventorSession {
  user: {
    name: string;
    email: string;
    initials: string;
    roles: NoventorRole[];
    /** cargo dentro de la organización — opcional para retrocompat con sesiones guardadas */
    cargo?: string;
  };
  organization: Organization;
}

const SESSION_STORAGE_KEY = "noventor.session";

export type AuthState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: "unauthorized" | "invalid" | "empty" }
  | { kind: "authenticated"; user: AuthenticatedUser }
  // Recovery — flujo de 2 pasos: (1) datos, (2) código 6 dígitos.
  | { kind: "recovery" }
  | { kind: "recovery_loading" }
  | { kind: "recovery_code"; email: string }
  | { kind: "recovery_code_loading"; email: string }
  | { kind: "recovery_error"; message: "unauthorized" | "invalid" | "empty" | "bad_code" }
  | { kind: "recovery_sent"; email: string };

export function mockAuthenticate(
  email: string
): { ok: true; user: AuthenticatedUser } | { ok: false; reason: "unauthorized" | "invalid" } {
  const trimmed = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { ok: false, reason: "invalid" };
  }
  const domain = trimmed.split("@")[1];
  if (UNAUTHORIZED_DOMAINS.includes(domain)) {
    return { ok: false, reason: "unauthorized" };
  }
  const localPart = trimmed.split("@")[0].split(/[.\-_]/)[0] ?? "Usuario";
  const orgSlug = domain.split(".")[0] ?? "organización";
  return {
    ok: true,
    user: {
      name: localPart.charAt(0).toUpperCase() + localPart.slice(1),
      email: trimmed,
      org: orgSlug.charAt(0).toUpperCase() + orgSlug.slice(1),
    },
  };
}

/**
 * Mock de recuperación de contraseña — verifica que el correo
 * esté en el whitelist (misma regla que el login real).
 */
export function mockRequestPasswordReset(
  email: string
): { ok: true } | { ok: false; reason: "unauthorized" | "invalid" } {
  const result = mockAuthenticate(email);
  if (!result.ok) return { ok: false, reason: result.reason };
  return { ok: true };
}

/**
 * Mock de verificación de código 6 dígitos. En producción esto validaría
 * contra un OTP real enviado por canal secundario. Acepta cualquier secuencia
 * de 6 dígitos numéricos para testing visual.
 */
export function mockVerifyCode(code: string): { ok: boolean } {
  return { ok: /^\d{6}$/.test(code.trim()) };
}

/* ------------------------------------------------------------------
   Sesión persistente — Fase 1 usa localStorage. Fase 2 sustituye
   esto por cookie httpOnly + JWT verificado en el servidor.
   ------------------------------------------------------------------ */

/**
 * Construye una NoventorSession completa a partir del email autenticado,
 * resolviendo la organización y los roles desde el seed mock. Si el email
 * tiene un override registrado (ver USER_OVERRIDES), usamos su nombre
 * completo y cargo en lugar de valores derivados del local-part.
 */
export function buildSessionFromEmail(email: string): NoventorSession | null {
  const result = mockAuthenticate(email);
  if (!result.ok) return null;
  const seed = resolveSeedByEmail(result.user.email);
  const override = resolveUserOverride(result.user.email);
  const name = override?.fullName ?? result.user.name;
  return {
    user: {
      name,
      email: result.user.email,
      initials: userInitials(name),
      roles: seed.defaultRoles,
      cargo: override?.cargo,
    },
    organization: seed.organization,
  };
}

export function saveSession(session: NoventorSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // quota excedida u otro error silencioso — no bloquea el flujo
  }
}

export function loadSession(): NoventorSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as NoventorSession;

    // Migración de schema: sesiones guardadas antes de los bloques 3-6 no tienen
    // portalUsers, contract, ssoIntegrations, etc. Invalidamos para forzar re-login
    // con el seed actual (que sí trae esos campos).
    if (!parsed?.organization?.portalUsers || !parsed?.organization?.contract) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // noop
  }
}
