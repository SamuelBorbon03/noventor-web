import { NextResponse } from "next/server";
import { findAdminProfile } from "@/lib/admin-auth";
import { verifyPassword, storedHashFor } from "@/lib/admin-password";
import {
  createSessionToken,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "@/lib/admin-session";
import { getLockStatus, registerFailure, resetAttempts } from "@/lib/admin-rate-limit";

/**
 * POST /api/admin/login — valida correo + contraseña en el SERVIDOR.
 *
 * Defensas:
 * - Límite de intentos: máximo 2 fallos; al segundo, la cuenta se bloquea 15 min
 *   (responde 429). Esto frena la fuerza bruta.
 * - Tamaño acotado de la entrada (anti-saturación).
 * - Respuesta uniforme: nunca dice si falló el correo o la clave.
 * - Cookie de sesión httpOnly + secure + firmada.
 */
export async function POST(req: Request) {
  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const password = body.password ?? "";

  // Defensa anti-saturación: rechaza entradas absurdamente grandes.
  if (email.length > 256 || password.length > 256) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // ¿La cuenta está bloqueada por intentos fallidos?
  const lock = getLockStatus(email);
  if (lock.locked) {
    return NextResponse.json(
      { ok: false, locked: true, retryAfterSeconds: lock.retryAfterSeconds },
      { status: 429 },
    );
  }

  const profile = findAdminProfile(email);
  const stored = storedHashFor(email);
  const valid = profile !== null && verifyPassword(password, stored);

  if (!valid) {
    registerFailure(email);
    const after = getLockStatus(email);
    if (after.locked) {
      return NextResponse.json(
        { ok: false, locked: true, retryAfterSeconds: after.retryAfterSeconds },
        { status: 429 },
      );
    }
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  // Login correcto → limpia el contador y emite la sesión.
  resetAttempts(email);
  const token = await createSessionToken(email);
  const res = NextResponse.json({ ok: true, profile });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
