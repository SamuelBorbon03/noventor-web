/**
 * admin-auth — perfiles e identidad del panel /admin de Noventor.
 *
 * IMPORTANTE: aquí NO viven contraseñas. La autenticación real ocurre en el
 * servidor (ver `admin-password.ts` + `/api/admin/login`) y la sesión viaja
 * como cookie httpOnly firmada (ver `admin-session.ts`). Esta lista solo
 * contiene datos de identidad NO secretos (nombre, rol, avatar) que la UI usa
 * para saludar al fundador y pintar su avatar.
 */

export interface AdminProfile {
  email: string;
  name: string;
  firstName: string;
  initials: string;
  role: string;
  avatarGradient: "gold-warm" | "gold-cool";
}

/**
 * Las tres cuentas con acceso al panel. Los emails son la fuente de verdad
 * para la identificación; la contraseña de cada cuenta se valida en el servidor
 * contra su hash guardado en variables de entorno.
 */
export const ADMIN_PROFILES: AdminProfile[] = [
  {
    email: "miguelhiguera@noventor.co",
    name: "Miguel Higuera Duque",
    firstName: "Miguel",
    initials: "MH",
    role: "CEO",
    avatarGradient: "gold-warm",
  },
  {
    email: "samuelborbon@noventor.co",
    name: "Samuel Muñoz Borbón",
    firstName: "Samuel",
    initials: "SB",
    role: "CPO",
    avatarGradient: "gold-cool",
  },
  {
    email: "ingridmunoz@noventor.co",
    name: "Ingrid Muñoz Rubio",
    firstName: "Ingrid",
    initials: "IM",
    role: "COO",
    avatarGradient: "gold-warm",
  },
];

export function findAdminProfile(email: string): AdminProfile | null {
  const normalized = email.trim().toLowerCase();
  return ADMIN_PROFILES.find((p) => p.email === normalized) ?? null;
}

export type IdentifyResult =
  | { ok: true; profile: AdminProfile }
  | { ok: false; reason: "invalid" | "unauthorized" };

/**
 * Identificación del Paso 1 del login. Es solo UX (muestra el avatar y el
 * saludo personalizado); NO otorga acceso. El acceso lo decide el servidor en
 * el Paso 2 al validar la contraseña. Por eso es seguro que esta lista viva en
 * el cliente: no contiene ningún secreto.
 */
export function identifyAdmin(email: string): IdentifyResult {
  const trimmed = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { ok: false, reason: "invalid" };
  }
  const profile = findAdminProfile(trimmed);
  if (!profile) return { ok: false, reason: "unauthorized" };
  return { ok: true, profile };
}
