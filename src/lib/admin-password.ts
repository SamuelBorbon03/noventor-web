import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * admin-password — verificación de contraseñas del panel /admin.
 *
 * Las contraseñas NUNCA se guardan en texto plano ni en el código. Se guardan
 * HASHEADAS con scrypt (módulo nativo de Node, sin dependencias externas) en
 * variables de entorno del servidor. Formato almacenado: "<salt-hex>:<hash-hex>".
 *
 * Aunque alguien accediera a las variables de entorno, el hash no revela la
 * contraseña. Y como nada de esto llega al navegador, no se puede leer con F12.
 */

const KEYLEN = 64;

/** Genera el hash de una contraseña (se usa al preparar las variables de entorno). */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, KEYLEN).toString("hex");
  return `${salt}:${hash}`;
}

/** Compara una contraseña contra su hash almacenado, en tiempo constante. */
export function verifyPassword(
  password: string,
  stored: string | undefined,
): boolean {
  if (!stored) return false;
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, KEYLEN);
  return (
    expected.length === actual.length && timingSafeEqual(expected, actual)
  );
}

/**
 * Devuelve el hash guardado para un email autorizado. Solo las 3 cuentas
 * fundadoras tienen una variable de entorno asociada.
 */
export function storedHashFor(email: string): string | undefined {
  const map: Record<string, string | undefined> = {
    "miguelhiguera@noventor.co": process.env.ADMIN_PASSWORD_MIGUEL,
    "samuelborbon@noventor.co": process.env.ADMIN_PASSWORD_SAMUEL,
    "ingridmunoz@noventor.co": process.env.ADMIN_PASSWORD_INGRID,
  };
  return map[email.trim().toLowerCase()];
}
