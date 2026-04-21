/**
 * Lógica mock de autenticación Noventor — compartida entre desktop (PortalEmpresarial)
 * y mobile (MobileNav). Es solo simulación visual; Fase 2 la reemplaza por Auth.js + Supabase.
 */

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
