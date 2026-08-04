import { SignJWT, jwtVerify } from "jose";

/**
 * admin-session — emisión y verificación de la sesión del panel /admin.
 *
 * La sesión es un JWT firmado con HMAC (HS256) usando ADMIN_AUTH_SECRET. Viaja
 * en una cookie httpOnly, así que el navegador no puede leerla ni falsificarla.
 * `jose` funciona tanto en el runtime de Node (route handlers) como en el Edge
 * (middleware), por eso se usa en ambos lados.
 */

export const SESSION_COOKIE = "noventor_admin_session";

/** Vigencia de la sesión. Corta a propósito: una sesión robada caduca pronto. */
export const SESSION_MAX_AGE = 60 * 60 * 12; // 12 horas

function getSecret(): Uint8Array {
  const secret = process.env.ADMIN_AUTH_SECRET;
  if (!secret) {
    throw new Error(
      "ADMIN_AUTH_SECRET no está definido. Agrégalo a .env.local (local) y a las variables de entorno de Vercel (producción).",
    );
  }
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  email: string;
}

export async function createSessionToken(email: string): Promise<string> {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(getSecret());
}

export async function verifySessionToken(
  token: string,
): Promise<SessionPayload | null> {
  try {
    // Algoritmo fijo: evita el ataque de confusión de algoritmo (p. ej. alg:none).
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ["HS256"] });
    if (typeof payload.email !== "string") return null;
    return { email: payload.email };
  } catch {
    return null;
  }
}
