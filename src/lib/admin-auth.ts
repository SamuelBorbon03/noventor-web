/**
 * admin-auth — sesión mock del panel /admin de Noventor.
 *
 * Solo 2 fundadores pueden ingresar. Todo vive en localStorage mientras no
 * tengamos backend; cambiar `ADMIN_BACKEND_ENABLED` a `true` cuando se
 * cablee Supabase/Auth.js para sustituir `loadSession` / `saveSession` por
 * llamadas reales.
 */

export const ADMIN_BACKEND_ENABLED = false;

export interface AdminProfile {
  email: string;
  name: string;
  firstName: string;
  initials: string;
  role: string;
  /** degradado identificador del avatar — distinto por fundador */
  avatarGradient: "gold-warm" | "gold-cool";
}

export interface AdminSession {
  profile: AdminProfile;
  loggedInAt: string;
}

const SESSION_KEY = "noventor.admin.session";

/** Password mock común — se reemplaza cuando se habilite backend real. */
export const ADMIN_MOCK_PASSWORD = "noventor2026";

/**
 * Whitelist de fundadores con acceso al panel. Estos dos emails son la
 * fuente de verdad; cualquier otro email rebota en login con error.
 */
export const ADMIN_PROFILES: AdminProfile[] = [
  {
    email: "miguel@noventor.com",
    name: "Miguel García",
    firstName: "Miguel",
    initials: "MG",
    role: "Co-fundador",
    avatarGradient: "gold-warm",
  },
  {
    email: "samuel@noventor.com",
    name: "Samuel Borbón",
    firstName: "Samuel",
    initials: "SB",
    role: "Co-fundador",
    avatarGradient: "gold-cool",
  },
];

export function findAdminProfile(email: string): AdminProfile | null {
  const normalized = email.trim().toLowerCase();
  return ADMIN_PROFILES.find((p) => p.email === normalized) ?? null;
}

export type IdentifyResult =
  | { ok: true; profile: AdminProfile }
  | { ok: false; reason: "invalid" | "unauthorized" };

export function identifyAdmin(email: string): IdentifyResult {
  const trimmed = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { ok: false, reason: "invalid" };
  }
  const profile = findAdminProfile(trimmed);
  if (!profile) return { ok: false, reason: "unauthorized" };
  return { ok: true, profile };
}

export type AuthenticateResult =
  | { ok: true; session: AdminSession }
  | { ok: false; reason: "bad_password" };

export function authenticateAdmin(profile: AdminProfile, password: string): AuthenticateResult {
  if (password !== ADMIN_MOCK_PASSWORD) {
    return { ok: false, reason: "bad_password" };
  }
  return {
    ok: true,
    session: {
      profile,
      loggedInAt: new Date().toISOString(),
    },
  };
}

export function saveAdminSession(session: AdminSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // noop
  }
}

export function loadAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    if (!parsed?.profile?.email || !findAdminProfile(parsed.profile.email)) {
      window.localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // noop
  }
}
