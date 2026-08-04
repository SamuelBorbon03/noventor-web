/**
 * admin-rate-limit — límite de intentos del login del panel.
 *
 * Regla (definida por Samuel): máximo 2 intentos fallidos; al segundo fallo la
 * cuenta queda bloqueada temporalmente. Esto neutraliza la fuerza bruta online:
 * un externo no puede seguir probando contraseñas.
 *
 * ⚠️ NOTA DE PRODUCCIÓN: este almacén vive en la MEMORIA del proceso. En
 * desarrollo local funciona perfecto. En Vercel (serverless) las funciones NO
 * comparten memoria entre invocaciones, así que para producción hay que
 * sustituir `store` por Vercel KV o Upstash Redis (misma interfaz). Mientras
 * tanto, el límite protege en local y en un servidor único.
 */

const MAX_FAILURES = 2;
const LOCK_MS = 15 * 60 * 1000; // 15 minutos de bloqueo

interface Attempt {
  failures: number;
  /** epoch ms hasta el que la cuenta está bloqueada; 0 = no bloqueada. */
  lockedUntil: number;
}

const store = new Map<string, Attempt>();

const keyFor = (email: string) => email.trim().toLowerCase();

export interface LockStatus {
  locked: boolean;
  retryAfterSeconds: number;
}

export function getLockStatus(email: string): LockStatus {
  const a = store.get(keyFor(email));
  const now = Date.now();
  if (a && a.lockedUntil > now) {
    return { locked: true, retryAfterSeconds: Math.ceil((a.lockedUntil - now) / 1000) };
  }
  return { locked: false, retryAfterSeconds: 0 };
}

/** Registra un intento fallido; activa el bloqueo al llegar al máximo. */
export function registerFailure(email: string): void {
  const k = keyFor(email);
  const now = Date.now();
  const a = store.get(k) ?? { failures: 0, lockedUntil: 0 };
  // Si un bloqueo anterior ya expiró, se reinicia el contador.
  if (a.lockedUntil && a.lockedUntil <= now) {
    a.failures = 0;
    a.lockedUntil = 0;
  }
  a.failures += 1;
  if (a.failures >= MAX_FAILURES) {
    a.lockedUntil = now + LOCK_MS;
  }
  store.set(k, a);
}

/** Limpia el contador tras un login exitoso. */
export function resetAttempts(email: string): void {
  store.delete(keyFor(email));
}

export const RATE_LIMIT = { MAX_FAILURES, LOCK_MS };
