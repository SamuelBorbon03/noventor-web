/**
 * Capa de persistencia mock para mutaciones del portal Noventor (bloque 3).
 * Añadir/editar usuarios, toggles de licencia, dominios permitidos, suscripción
 * a novedades del ecosistema — todo vive en localStorage por organización.
 *
 * Fase 2 reemplaza este archivo por llamadas a Supabase/Postgres.
 */

import {
  type PortalUser,
  type NoventorRole,
  type PortalUserStatus,
} from "./noventor-mock-data";

/* ------------------------------------------------------------------
   Usuarios del portal — overrides sobre el seed por orgId.
   Guardamos la lista completa (no diffs) por simplicidad.
   ------------------------------------------------------------------ */
const USERS_KEY = (orgId: string) => `noventor.portal.users.${orgId}`;
const DOMAINS_KEY = (orgId: string) => `noventor.portal.domains.${orgId}`;
const LICENSES_KEY = (orgId: string) => `noventor.portal.licenses.${orgId}`;
const ECO_SUBSCRIBED_KEY = "noventor.portal.ecoSubscribed";

function safeGet<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function safeSet<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // noop
  }
}

/* ---- Usuarios ---- */
export function loadUsers(orgId: string, fallback: PortalUser[]): PortalUser[] {
  return safeGet<PortalUser[]>(USERS_KEY(orgId)) ?? fallback;
}

export function saveUsers(orgId: string, users: PortalUser[]): void {
  safeSet(USERS_KEY(orgId), users);
}

export function upsertUser(orgId: string, users: PortalUser[], user: PortalUser): PortalUser[] {
  const idx = users.findIndex((u) => u.email === user.email);
  const next = idx >= 0 ? users.map((u, i) => (i === idx ? user : u)) : [...users, user];
  saveUsers(orgId, next);
  return next;
}

export function removeUser(orgId: string, users: PortalUser[], email: string): PortalUser[] {
  const next = users.filter((u) => u.email !== email);
  saveUsers(orgId, next);
  return next;
}

export function updateUserRole(
  orgId: string,
  users: PortalUser[],
  email: string,
  roles: NoventorRole[]
): PortalUser[] {
  const next = users.map((u) => (u.email === email ? { ...u, roles } : u));
  saveUsers(orgId, next);
  return next;
}

export function updateUserStatus(
  orgId: string,
  users: PortalUser[],
  email: string,
  status: PortalUserStatus
): PortalUser[] {
  const next = users.map((u) => (u.email === email ? { ...u, status } : u));
  saveUsers(orgId, next);
  return next;
}

export function toggleUserLicense(
  orgId: string,
  users: PortalUser[],
  email: string,
  toolId: string
): PortalUser[] {
  const next = users.map((u) => {
    if (u.email !== email) return u;
    const has = u.licensedTools.includes(toolId);
    return { ...u, licensedTools: has ? u.licensedTools.filter((t) => t !== toolId) : [...u.licensedTools, toolId] };
  });
  saveUsers(orgId, next);
  return next;
}

/* ---- Dominios permitidos ---- */
export function loadDomains(orgId: string, fallback: string[]): string[] {
  return safeGet<string[]>(DOMAINS_KEY(orgId)) ?? fallback;
}

export function saveDomains(orgId: string, domains: string[]): void {
  safeSet(DOMAINS_KEY(orgId), domains);
}

/* ---- Contadores derivados de licencias ---- */
export interface LicenseOverride {
  used: number;
}

export function loadLicenseOverride(orgId: string): LicenseOverride | null {
  return safeGet<LicenseOverride>(LICENSES_KEY(orgId));
}

export function saveLicenseOverride(orgId: string, override: LicenseOverride): void {
  safeSet(LICENSES_KEY(orgId), override);
}

/* ---- Preferencias de ecosistema (suscripción a novedades) ---- */
export function isEcoSubscribed(): boolean {
  return safeGet<boolean>(ECO_SUBSCRIBED_KEY) === true;
}

export function setEcoSubscribed(subscribed: boolean): void {
  safeSet(ECO_SUBSCRIBED_KEY, subscribed);
}

/* ---- Validación rápida de dominios ---- */
export function isValidDomain(domain: string): boolean {
  const trimmed = domain.trim().toLowerCase();
  if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/.test(trimmed)) return false;
  const PERSONAL = ["gmail.com", "hotmail.com", "yahoo.com", "outlook.com", "icloud.com", "live.com", "aol.com", "protonmail.com"];
  return !PERSONAL.includes(trimmed);
}
