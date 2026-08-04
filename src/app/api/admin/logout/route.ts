import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin-session";

/**
 * POST /api/admin/logout — cierra la sesión borrando la cookie.
 * Solo acepta peticiones del propio sitio (verificación de Origin).
 */
export async function POST(req: Request) {
  // Anti-CSRF: rechaza si el origen no es el propio sitio.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
