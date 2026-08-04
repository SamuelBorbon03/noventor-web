import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/admin-session";

/**
 * Guardia de servidor del panel /admin.
 *
 * - Sin sesión válida → redirige a /admin/login. Esto cierra el agujero de
 *   entrar escribiendo la URL directa (p. ej. /admin/finanzas).
 * - Con sesión visitando /admin/login → redirige al dashboard.
 *
 * Corre en el Edge antes de renderizar cualquier página de /admin. La cookie
 * va firmada, así que no se puede falsificar una sesión.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  const isLoginRoute = pathname === "/admin/login";

  if (!session && !isLoginRoute) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (session && isLoginRoute) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
