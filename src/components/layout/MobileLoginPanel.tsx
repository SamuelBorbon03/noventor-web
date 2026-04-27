"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import {
  type AuthState,
  mockAuthenticate,
  mockRequestPasswordReset,
  mockVerifyCode,
  buildSessionFromEmail,
  saveSession,
  loadSession,
  clearSession,
} from "@/lib/noventor-auth";

export function MobileLoginPanel() {
  const router = useRouter();
  const [auth, setAuth] = useState<AuthState>({ kind: "idle" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [recoveryName, setRecoveryName] = useState("");
  const [recoveryOrg, setRecoveryOrg] = useState("");
  const [recoveryRole, setRecoveryRole] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");

  // Hidrata sesión desde localStorage tras el mount (evita hydration mismatch).
  useEffect(() => {
    const session = loadSession();
    if (session) {
      setAuth({
        kind: "authenticated",
        user: {
          name: session.user.name,
          email: session.user.email,
          org: session.organization.name,
        },
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setAuth({ kind: "error", message: "empty" });
      return;
    }
    setAuth({ kind: "loading" });
    setTimeout(() => {
      const result = mockAuthenticate(email);
      if (!result.ok) { setAuth({ kind: "error", message: result.reason }); return; }
      if (password.length < 4) { setAuth({ kind: "error", message: "invalid" }); return; }
      // Persiste + navega directo al portal tras el login.
      const session = buildSessionFromEmail(result.user.email);
      if (session) saveSession(session);
      setAuth({
        kind: "authenticated",
        user: { ...result.user, org: session?.organization.name ?? result.user.org },
      });
      router.push("/portal");
    }, 900);
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !recoveryName.trim() || !recoveryOrg.trim() || !recoveryRole.trim()) {
      setAuth({ kind: "recovery_error", message: "empty" });
      return;
    }
    setAuth({ kind: "recovery_loading" });
    setTimeout(() => {
      const result = mockRequestPasswordReset(email);
      if (!result.ok) { setAuth({ kind: "recovery_error", message: result.reason }); return; }
      setAuth({ kind: "recovery_code", email: email.trim().toLowerCase() });
      setRecoveryCode("");
    }, 900);
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (auth.kind !== "recovery_code") return;
    if (!recoveryCode.trim()) { setAuth({ kind: "recovery_error", message: "empty" }); return; }
    const verify = mockVerifyCode(recoveryCode);
    if (!verify.ok) { setAuth({ kind: "recovery_error", message: "bad_code" }); return; }
    const emailSnapshot = auth.email;
    setAuth({ kind: "recovery_code_loading", email: emailSnapshot });
    setTimeout(() => setAuth({ kind: "recovery_sent", email: emailSnapshot }), 700);
  };

  const resetRecoveryFields = () => {
    setRecoveryName(""); setRecoveryOrg(""); setRecoveryRole(""); setRecoveryCode("");
  };

  const handleLogout = () => {
    clearSession();
    setAuth({ kind: "idle" }); setEmail(""); setPassword(""); resetRecoveryFields();
  };

  const handleGoToPortal = () => {
    router.push("/portal");
  };

  const isAuthenticated = auth.kind === "authenticated";
  const isRecoveryData =
    auth.kind === "recovery" ||
    auth.kind === "recovery_loading" ||
    (auth.kind === "recovery_error" && auth.message !== "bad_code" && auth.message !== "empty"
      ? true
      : auth.kind === "recovery_error" && auth.message === "empty"
        ? !recoveryCode // si no hay código, el empty es del paso 1
        : false);
  const isRecoveryCode =
    auth.kind === "recovery_code" ||
    auth.kind === "recovery_code_loading" ||
    (auth.kind === "recovery_error" && auth.message === "bad_code") ||
    (auth.kind === "recovery_error" && auth.message === "empty" && !!recoveryCode.length === false && false);
  const isRecoverySent = auth.kind === "recovery_sent";

  // Versión simple y correcta: diferenciar por presencia de `email` en state recovery_code
  // (el paso 2 siempre viene de un estado recovery_code/_loading; errores en paso 2 son bad_code)
  const inCodeStep =
    auth.kind === "recovery_code" ||
    auth.kind === "recovery_code_loading" ||
    (auth.kind === "recovery_error" && auth.message === "bad_code");
  const inDataStep =
    auth.kind === "recovery" ||
    auth.kind === "recovery_loading" ||
    (auth.kind === "recovery_error" && !inCodeStep);

  const isRecoveryMode =
    inDataStep || inCodeStep || isRecoverySent;

  return (
    <div className="mt-6 pt-6 border-t border-border-soft">
      <div className="rounded-card bg-surface-elevated border border-gold/20 overflow-hidden">
        <div className="h-[2px] bg-gold-gradient" />

        {isAuthenticated && (
          <div className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-obsidian font-semibold">
                {auth.user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-body font-semibold text-ivory truncate">Hola, {auth.user.name}</p>
                <p className="text-caption text-ivory/60 truncate">{auth.user.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoToPortal}
              className="group flex items-center justify-between w-full px-4 py-3 rounded-[6px] bg-gold-gradient text-obsidian font-semibold text-small"
            >
              <span>Ir al portal de {auth.user.org}</span>
              <span>→</span>
            </button>

            <button type="button" onClick={handleLogout} className="mt-4 block w-full text-left text-small text-ivory/60 hover:text-ivory py-1">
              Cerrar sesión
            </button>
          </div>
        )}

        {!isAuthenticated && !isRecoveryMode && (
          <form onSubmit={handleSubmit} noValidate className="p-5">
            <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-1.5">Portal Empresarial</p>
            <h3 className="text-body font-semibold text-ivory mb-4 leading-snug">Entra al portal de tu organización.</h3>

            <div className="space-y-3">
              <div>
                <label htmlFor="m-pe-email" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Correo corporativo</label>
                <input
                  id="m-pe-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (auth.kind === "error") setAuth({ kind: "idle" }); }}
                  placeholder="tu.nombre@empresa.com"
                  className={cn(
                    "block w-full px-3 py-3 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-base",
                    "focus:outline-none focus:ring-1 focus:ring-gold/60",
                    auth.kind === "error" && auth.message !== "empty"
                      ? "border-red-500/50"
                      : "border-border-strong/60 focus:border-gold/50"
                  )}
                />
              </div>
              <div>
                <label htmlFor="m-pe-password" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Contraseña</label>
                <div className="relative">
                  <input
                    id="m-pe-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); if (auth.kind === "error") setAuth({ kind: "idle" }); }}
                    placeholder="••••••••"
                    className={cn(
                      "block w-full px-3 py-3 pr-11 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-base",
                      "focus:outline-none focus:ring-1 focus:ring-gold/60",
                      auth.kind === "error" && auth.message !== "empty"
                        ? "border-red-500/50"
                        : "border-border-strong/60 focus:border-gold/50"
                    )}
                  />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Ocultar" : "Mostrar"} className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/50">
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M3 3l14 14M7.5 7.5A3 3 0 0012.5 12.5M4.5 10.5a9 9 0 0111 0M9.5 4.5a9 9 0 016 4.5" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M1.5 10s3-6 8.5-6 8.5 6 8.5 6-3 6-8.5 6S1.5 10 1.5 10z" />
                        <circle cx="10" cy="10" r="2.5" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {auth.kind === "error" && auth.message === "empty" && (
              <div className="mt-3 p-3 rounded-[6px] bg-gold/5 border border-gold/25">
                <p className="text-small font-medium text-ivory">Completa los campos</p>
              </div>
            )}

            {auth.kind === "error" && auth.message !== "empty" && (
              <div className="mt-3 p-3 rounded-[6px] bg-red-500/8 border border-red-500/25">
                <p className="text-small font-medium text-red-300 mb-1">
                  {auth.message === "unauthorized" ? "Correo no autorizado" : "Credenciales inválidas"}
                </p>
                {auth.message === "unauthorized" && (
                  <p className="text-caption text-ivory/60 leading-relaxed">
                    <a href="mailto:contacto@noventor.com" className="text-gold underline underline-offset-2">Contáctanos</a>{" "}
                    para aliarte con Noventor.
                  </p>
                )}
              </div>
            )}

            <button type="button" onClick={() => { setAuth({ kind: "recovery" }); setPassword(""); }} className="block mt-3 text-caption text-gold/80 hover:text-gold">
              ¿Olvidaste tu contraseña?
            </button>

            <button
              type="submit"
              disabled={auth.kind === "loading"}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-[6px] font-semibold text-small tracking-wide bg-gold-gradient text-obsidian disabled:opacity-70"
            >
              {auth.kind === "loading" ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                    <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Verificando…
                </>
              ) : (
                <>Iniciar sesión</>
              )}
            </button>

            <p className="mt-3 text-caption text-ivory/50 text-center">
              Acceso reservado a organizaciones autorizadas.
            </p>
          </form>
        )}

        {/* Recovery paso 1 */}
        {inDataStep && (
          <form onSubmit={handleRecoverySubmit} noValidate className="p-5">
            <button type="button" onClick={() => { setAuth({ kind: "idle" }); resetRecoveryFields(); }} className="inline-flex items-center gap-1.5 text-caption text-ivory/60 hover:text-gold mb-3">
              <span>←</span> Volver
            </button>

            <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-1.5">Paso 1 de 2</p>
            <h3 className="text-body font-semibold text-ivory mb-2 leading-snug">Confirma tu identidad</h3>
            <p className="text-caption text-ivory/60 leading-relaxed mb-4">
              Por política de seguridad, validamos tu identidad en la organización.
            </p>

            <div className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                placeholder="Correo corporativo"
                className="block w-full px-3 py-3 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-base focus:outline-none focus:ring-1 focus:ring-gold/60"
              />
              <input
                type="text"
                value={recoveryName}
                onChange={(e) => { setRecoveryName(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                placeholder="Nombre completo"
                className="block w-full px-3 py-3 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-base focus:outline-none focus:ring-1 focus:ring-gold/60"
              />
              <input
                type="text"
                value={recoveryOrg}
                onChange={(e) => { setRecoveryOrg(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                placeholder="Organización"
                className="block w-full px-3 py-3 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-base focus:outline-none focus:ring-1 focus:ring-gold/60"
              />
              <input
                type="text"
                value={recoveryRole}
                onChange={(e) => { setRecoveryRole(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                placeholder="Cargo"
                className="block w-full px-3 py-3 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-base focus:outline-none focus:ring-1 focus:ring-gold/60"
              />
            </div>

            {auth.kind === "recovery_error" && (
              <div className={cn(
                "mt-3 p-3 rounded-[6px] border",
                auth.message === "empty" ? "bg-gold/5 border-gold/25" : "bg-red-500/8 border-red-500/25"
              )}>
                <p className={cn(
                  "text-small font-medium",
                  auth.message === "empty" ? "text-ivory" : "text-red-300"
                )}>
                  {auth.message === "empty"
                    ? "Completa todos los campos"
                    : auth.message === "unauthorized"
                      ? "Correo no autorizado"
                      : "Correo inválido"}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={auth.kind === "recovery_loading"}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-[6px] font-semibold text-small bg-gold-gradient text-obsidian disabled:opacity-70"
            >
              {auth.kind === "recovery_loading" ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                    <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Verificando…
                </>
              ) : (
                <>Continuar</>
              )}
            </button>
          </form>
        )}

        {/* Recovery paso 2 — código */}
        {inCodeStep && (
          <form onSubmit={handleCodeSubmit} noValidate className="p-5">
            <button type="button" onClick={() => setAuth({ kind: "recovery" })} className="inline-flex items-center gap-1.5 text-caption text-ivory/60 hover:text-gold mb-3">
              <span>←</span> Volver
            </button>

            <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-1.5">Paso 2 de 2</p>
            <h3 className="text-body font-semibold text-ivory mb-2 leading-snug">Verifica tu identidad</h3>
            <p className="text-caption text-ivory/60 leading-relaxed mb-4">
              Enviamos un código de 6 dígitos a un método secundario. Ingrésalo para continuar.
            </p>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={recoveryCode}
              onChange={(e) => {
                setRecoveryCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                if (auth.kind === "recovery_error") {
                  setAuth({ kind: "recovery_code", email: email.trim().toLowerCase() });
                }
              }}
              placeholder="000000"
              className={cn(
                "block w-full px-3 py-3 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-h3 font-mono text-center tracking-[0.5em]",
                "focus:outline-none focus:ring-1 focus:ring-gold/60",
                auth.kind === "recovery_error" && auth.message === "bad_code"
                  ? "border-red-500/50"
                  : "border-border-strong/60"
              )}
            />

            {auth.kind === "recovery_error" && auth.message === "bad_code" && (
              <div className="mt-3 p-3 rounded-[6px] bg-red-500/8 border border-red-500/25">
                <p className="text-small font-medium text-red-300">Código inválido</p>
              </div>
            )}

            <button
              type="submit"
              disabled={auth.kind === "recovery_code_loading"}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-[6px] font-semibold text-small bg-gold-gradient text-obsidian disabled:opacity-70"
            >
              {auth.kind === "recovery_code_loading" ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                    <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Verificando…
                </>
              ) : (
                <>Verificar código</>
              )}
            </button>
          </form>
        )}

        {isRecoverySent && auth.kind === "recovery_sent" && (
          <div className="p-5">
            <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3 className="text-body font-semibold text-ivory mb-2 leading-snug">Revisa tu correo.</h3>
            <p className="text-small text-ivory/70 leading-relaxed mb-4">
              Si los datos coinciden, enviamos instrucciones a{" "}
              <span className="text-gold font-medium break-all">{auth.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => { setAuth({ kind: "idle" }); resetRecoveryFields(); }}
              className="w-full inline-flex items-center justify-center py-3 rounded-[6px] border border-border-strong/60 text-small font-medium text-ivory"
            >
              Volver al login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
