import { cookies } from "next/headers";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/admin-session";
import { findAdminProfile } from "@/lib/admin-auth";
import type { Metadata } from "next";
import { AdminSessionProvider } from "@/components/admin/AdminSessionProvider";

export const metadata: Metadata = {
  // El panel nunca debe aparecer en buscadores, sobreviva o no el noindex global.
  robots: { index: false, follow: false },
};

/**
 * Layout del panel. Lee la cookie de sesión en el SERVIDOR, resuelve el perfil
 * del fundador y lo entrega a los componentes cliente vía contexto.
 *
 * El middleware garantiza que solo se llegue aquí con sesión válida (salvo en
 * /admin/login, donde el perfil será null y no se usa).
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  const profile = session ? findAdminProfile(session.email) : null;

  return <AdminSessionProvider profile={profile}>{children}</AdminSessionProvider>;
}
