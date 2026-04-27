"use client";

import { useEffect, useRef, useState } from "react";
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

export function PortalEmpresarial() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [auth, setAuth] = useState<AuthState>({ kind: "idle" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  // Campos extra de recovery — identidad corporativa
  const [recoveryName, setRecoveryName] = useState("");
  const [recoveryOrg, setRecoveryOrg] = useState("");
  const [recoveryRole, setRecoveryRole] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Hidrata sesión persistida en localStorage (post-mount para evitar mismatch SSR).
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

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setAuth({ kind: "error", message: "empty" });
      return;
    }
    setAuth({ kind: "loading" });
    setTimeout(() => {
      const result = mockAuthenticate(email);
      if (!result.ok) {
        setAuth({ kind: "error", message: result.reason });
        return;
      }
      if (password.length < 4) {
        setAuth({ kind: "error", message: "invalid" });
        return;
      }
      // Persiste sesión completa (usuario + organización + roles) y navega
      // directo al portal — el dropdown autenticado queda solo para cuando
      // el usuario ya logueado vuelve a la web pública.
      const session = buildSessionFromEmail(result.user.email);
      if (session) saveSession(session);
      setAuth({
        kind: "authenticated",
        user: {
          ...result.user,
          // Usa el nombre real de la organización desde el seed, no el slug
          // derivado del dominio (que se ve feo: "Colegiosanjose" vs "Colegio San José").
          org: session?.organization.name ?? result.user.org,
        },
      });
      setOpen(false);
      router.push("/portal");
    }, 900);
  };

  // Recovery paso 1 — datos de identidad corporativa
  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !email.trim() ||
      !recoveryName.trim() ||
      !recoveryOrg.trim() ||
      !recoveryRole.trim()
    ) {
      setAuth({ kind: "recovery_error", message: "empty" });
      return;
    }
    setAuth({ kind: "recovery_loading" });
    setTimeout(() => {
      const result = mockRequestPasswordReset(email);
      if (!result.ok) {
        setAuth({ kind: "recovery_error", message: result.reason });
        return;
      }
      setAuth({ kind: "recovery_code", email: email.trim().toLowerCase() });
      setRecoveryCode("");
    }, 900);
  };

  // Recovery paso 2 — verificación de código 6 dígitos
  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (auth.kind !== "recovery_code") return;
    if (!recoveryCode.trim()) {
      setAuth({ kind: "recovery_error", message: "empty" });
      return;
    }
    const verify = mockVerifyCode(recoveryCode);
    if (!verify.ok) {
      setAuth({ kind: "recovery_error", message: "bad_code" });
      return;
    }
    const emailSnapshot = auth.email;
    setAuth({ kind: "recovery_code_loading", email: emailSnapshot });
    setTimeout(() => {
      setAuth({ kind: "recovery_sent", email: emailSnapshot });
    }, 700);
  };

  const resetRecoveryFields = () => {
    setRecoveryName("");
    setRecoveryOrg("");
    setRecoveryRole("");
    setRecoveryCode("");
  };

  const handleLogout = () => {
    clearSession();
    setAuth({ kind: "idle" });
    setEmail("");
    setPassword("");
    resetRecoveryFields();
  };

  const handleGoToPortal = () => {
    setOpen(false);
    router.push("/portal");
  };

  const goToRecovery = () => {
    setAuth({ kind: "recovery" });
    setPassword("");
  };

  const backToLogin = () => {
    setAuth({ kind: "idle" });
    resetRecoveryFields();
  };

  const isAuthenticated = auth.kind === "authenticated";
  const isRecoveryData =
    auth.kind === "recovery" ||
    auth.kind === "recovery_loading" ||
    (auth.kind === "recovery_error" && auth.message !== "bad_code");
  const isRecoveryCode =
    auth.kind === "recovery_code" ||
    auth.kind === "recovery_code_loading" ||
    (auth.kind === "recovery_error" && auth.message === "bad_code");
  const isRecoverySent = auth.kind === "recovery_sent";
  const isRecoveryMode = isRecoveryData || isRecoveryCode || isRecoverySent;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          "inline-flex items-center gap-2 text-small font-medium transition-colors",
          "px-4 py-2 rounded-[6px] border border-border-strong/60",
          open || isAuthenticated
            ? "text-gold border-gold/40 bg-gold/5"
            : "text-ivory/90 hover:text-gold hover:border-gold/30"
        )}
      >
        {isAuthenticated ? (
          <>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="8" cy="5.5" r="2.5" />
              <path d="M3 13.5c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
            </svg>
            {auth.user.name}
          </>
        ) : (
          <>Portal Empresarial</>
        )}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cn("transition-transform duration-300", open && "rotate-180")}>
          <polyline points="2,3.5 5,6.5 8,3.5" />
        </svg>
      </button>

      <div
        role="dialog"
        aria-label="Portal empresarial"
        className={cn(
          "absolute right-0 top-full mt-3 w-[360px] origin-top-right",
          "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
        )}
      >
        <div className="rounded-card bg-surface-elevated border border-gold/20 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75),0_0_0_1px_rgba(216,194,156,0.08)] ring-1 ring-gold/5">
          <div className="h-[2px] bg-gold-gradient" />

          {isAuthenticated && (
            <div className="p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-obsidian font-semibold text-base">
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
                className="group flex items-center justify-between w-full px-4 py-3 rounded-[6px] bg-gold-gradient text-obsidian font-semibold text-small tracking-wide hover:brightness-105 transition"
              >
                <span>Ir al portal de {auth.user.org}</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </button>

              <div className="mt-5 pt-5 border-t border-border-soft space-y-2">
                <button type="button" onClick={(e) => e.preventDefault()} className="block w-full text-left text-small text-ivory/80 hover:text-gold transition-colors py-1">
                  Mi cuenta
                </button>
                <button type="button" onClick={handleLogout} className="block w-full text-left text-small text-ivory/60 hover:text-ivory transition-colors py-1">
                  Cerrar sesión
                </button>
              </div>
            </div>
          )}

          {!isAuthenticated && !isRecoveryMode && (
            <form onSubmit={handleSubmit} noValidate className="p-6">
              <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-1.5">Acceso autorizado</p>
              <h3 className="text-body-l font-semibold text-ivory mb-5 leading-snug">Entra al portal de tu organización.</h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="pe-email" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Correo corporativo</label>
                  <input
                    id="pe-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (auth.kind === "error") setAuth({ kind: "idle" }); }}
                    placeholder="tu.nombre@empresa.com"
                    className={cn(
                      "block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-small",
                      "focus:outline-none focus:ring-1 focus:ring-gold/60 transition-colors",
                      auth.kind === "error" && auth.message !== "empty"
                        ? "border-red-500/50"
                        : "border-border-strong/60 focus:border-gold/50"
                    )}
                  />
                </div>

                <div>
                  <label htmlFor="pe-password" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Contraseña</label>
                  <div className="relative">
                    <input
                      id="pe-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); if (auth.kind === "error") setAuth({ kind: "idle" }); }}
                      placeholder="••••••••"
                      className={cn(
                        "block w-full px-3 py-2.5 pr-10 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-small",
                        "focus:outline-none focus:ring-1 focus:ring-gold/60 transition-colors",
                        auth.kind === "error" && auth.message !== "empty"
                          ? "border-red-500/50"
                          : "border-border-strong/60 focus:border-gold/50"
                      )}
                    />
                    <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Ocultar" : "Mostrar"} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ivory/50 hover:text-ivory transition-colors">
                      {showPassword ? (
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                          <path d="M3 3l14 14M7.5 7.5A3 3 0 0012.5 12.5M4.5 10.5a9 9 0 0111 0M9.5 4.5a9 9 0 016 4.5" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                          <path d="M1.5 10s3-6 8.5-6 8.5 6 8.5 6-3 6-8.5 6S1.5 10 1.5 10z" />
                          <circle cx="10" cy="10" r="2.5" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {auth.kind === "error" && auth.message === "empty" && (
                <div className="mt-4 p-3 rounded-[6px] bg-gold/5 border border-gold/25">
                  <p className="text-small font-medium text-ivory mb-1">Completa los campos</p>
                  <p className="text-caption text-ivory/60 leading-relaxed">Ingresa tu correo y contraseña para continuar.</p>
                </div>
              )}

              {auth.kind === "error" && auth.message !== "empty" && (
                <div className="mt-4 p-3 rounded-[6px] bg-red-500/8 border border-red-500/25">
                  <p className="text-small font-medium text-red-300 mb-1">
                    {auth.message === "unauthorized" ? "Correo no autorizado" : "Credenciales inválidas"}
                  </p>
                  <p className="text-caption text-ivory/60 leading-relaxed">
                    {auth.message === "unauthorized" ? (
                      <>¿Quieres aliarte con Noventor?{" "}<a href="mailto:contacto@noventor.com" className="text-gold hover:text-gold-soft underline underline-offset-2">Contáctanos ahora</a>.</>
                    ) : (
                      <>Revisa el correo y la contraseña e inténtalo de nuevo.</>
                    )}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between mt-4 mb-5">
                <label className="inline-flex items-center gap-2 text-caption text-ivory/70 cursor-pointer select-none">
                  <input type="checkbox" className="accent-gold w-3.5 h-3.5" />
                  Recordarme
                </label>
                <button type="button" onClick={goToRecovery} className="text-caption text-gold/80 hover:text-gold transition-colors">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              <button
                type="submit"
                disabled={auth.kind === "loading"}
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 py-3 rounded-[6px] font-semibold text-small tracking-wide",
                  "bg-gold-gradient text-obsidian transition-[filter,opacity] duration-200",
                  "hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed"
                )}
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

              <p className="mt-4 pt-4 border-t border-border-soft text-caption text-ivory/50 leading-relaxed text-center">
                Acceso reservado a organizaciones y personas autorizadas.
              </p>
            </form>
          )}

          {/* Recovery paso 1 — datos de identidad */}
          {isRecoveryData && (
            <form onSubmit={handleRecoverySubmit} noValidate className="p-6">
              <button type="button" onClick={backToLogin} className="inline-flex items-center gap-1.5 text-caption text-ivory/60 hover:text-gold transition-colors mb-4">
                <span>←</span> Volver al login
              </button>

              <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-1.5">Recuperar acceso · Paso 1 de 2</p>
              <h3 className="text-body-l font-semibold text-ivory mb-2 leading-snug">Confirma tus datos corporativos.</h3>
              <p className="text-caption text-ivory/60 leading-relaxed mb-5">
                Por política de seguridad, la recuperación requiere validar tu identidad en la organización.
              </p>

              <div className="space-y-4">
                <div>
                  <label htmlFor="pe-r-email" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Correo corporativo</label>
                  <input
                    id="pe-r-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                    placeholder="tu.nombre@empresa.com"
                    className={cn(
                      "block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-small",
                      "focus:outline-none focus:ring-1 focus:ring-gold/60",
                      auth.kind === "recovery_error" && auth.message !== "empty" && auth.message !== "bad_code"
                        ? "border-red-500/50"
                        : "border-border-strong/60 focus:border-gold/50"
                    )}
                  />
                </div>
                <div>
                  <label htmlFor="pe-r-name" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Nombre completo</label>
                  <input
                    id="pe-r-name"
                    type="text"
                    value={recoveryName}
                    onChange={(e) => { setRecoveryName(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                    placeholder="Tu nombre completo"
                    className={cn(
                      "block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-small",
                      "focus:outline-none focus:ring-1 focus:ring-gold/60",
                      auth.kind === "recovery_error" && auth.message !== "bad_code"
                        ? "border-red-500/50"
                        : "border-border-strong/60 focus:border-gold/50"
                    )}
                  />
                </div>
                <div>
                  <label htmlFor="pe-r-org" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Organización</label>
                  <input
                    id="pe-r-org"
                    type="text"
                    value={recoveryOrg}
                    onChange={(e) => { setRecoveryOrg(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                    placeholder="Nombre de la empresa o institución"
                    className={cn(
                      "block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-small",
                      "focus:outline-none focus:ring-1 focus:ring-gold/60",
                      auth.kind === "recovery_error" && auth.message !== "bad_code"
                        ? "border-red-500/50"
                        : "border-border-strong/60 focus:border-gold/50"
                    )}
                  />
                </div>
                <div>
                  <label htmlFor="pe-r-role" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Cargo</label>
                  <input
                    id="pe-r-role"
                    type="text"
                    value={recoveryRole}
                    onChange={(e) => { setRecoveryRole(e.target.value); if (auth.kind === "recovery_error") setAuth({ kind: "recovery" }); }}
                    placeholder="Tu posición en la organización"
                    className={cn(
                      "block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border text-ivory placeholder:text-ivory/30 text-small",
                      "focus:outline-none focus:ring-1 focus:ring-gold/60",
                      auth.kind === "recovery_error" && auth.message !== "bad_code"
                        ? "border-red-500/50"
                        : "border-border-strong/60 focus:border-gold/50"
                    )}
                  />
                </div>
              </div>

              {auth.kind === "recovery_error" && (
                <div className={cn(
                  "mt-4 p-3 rounded-[6px] border",
                  auth.message === "empty" ? "bg-gold/5 border-gold/25" : "bg-red-500/8 border-red-500/25"
                )}>
                  <p className={cn(
                    "text-small font-medium mb-1",
                    auth.message === "empty" ? "text-ivory" : "text-red-300"
                  )}>
                    {auth.message === "empty"
                      ? "Completa todos los campos"
                      : auth.message === "unauthorized"
                        ? "Correo no autorizado"
                        : "Correo inválido"}
                  </p>
                  {auth.message === "unauthorized" && (
                    <p className="text-caption text-ivory/60 leading-relaxed">
                      Solo se recuperan credenciales de correos autorizados.
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={auth.kind === "recovery_loading"}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 rounded-[6px] font-semibold text-small tracking-wide bg-gold-gradient text-obsidian disabled:opacity-70 disabled:cursor-not-allowed"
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

          {/* Recovery paso 2 — código 6 dígitos */}
          {isRecoveryCode && (
            <form onSubmit={handleCodeSubmit} noValidate className="p-6">
              <button type="button" onClick={() => setAuth({ kind: "recovery" })} className="inline-flex items-center gap-1.5 text-caption text-ivory/60 hover:text-gold transition-colors mb-4">
                <span>←</span> Volver
              </button>

              <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-1.5">Recuperar acceso · Paso 2 de 2</p>
              <h3 className="text-body-l font-semibold text-ivory mb-2 leading-snug">Verifica tu identidad.</h3>
              <p className="text-caption text-ivory/60 leading-relaxed mb-5">
                Enviamos un código de 6 dígitos a un método secundario de contacto asociado a tu cuenta. Ingrésalo para continuar.
              </p>

              <div>
                <label htmlFor="pe-r-code" className="block text-caption uppercase tracking-[0.16em] text-ivory/70 mb-1.5">Código de verificación</label>
                <input
                  id="pe-r-code"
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
                      : "border-border-strong/60 focus:border-gold/50"
                  )}
                />
                <p className="mt-2 text-caption text-ivory/50 leading-relaxed">
                  El código vence en unos minutos.{" "}
                  <button type="button" onClick={(e) => e.preventDefault()} className="text-gold hover:text-gold-soft underline underline-offset-2">
                    Reenviar
                  </button>
                </p>
              </div>

              {auth.kind === "recovery_error" && auth.message === "bad_code" && (
                <div className="mt-4 p-3 rounded-[6px] bg-red-500/8 border border-red-500/25">
                  <p className="text-small font-medium text-red-300 mb-1">Código inválido</p>
                  <p className="text-caption text-ivory/60 leading-relaxed">Ingresa los 6 dígitos recibidos.</p>
                </div>
              )}

              {auth.kind === "recovery_error" && auth.message === "empty" && (
                <div className="mt-4 p-3 rounded-[6px] bg-gold/5 border border-gold/25">
                  <p className="text-small font-medium text-ivory">Ingresa el código</p>
                </div>
              )}

              <button
                type="submit"
                disabled={auth.kind === "recovery_code_loading"}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 rounded-[6px] font-semibold text-small tracking-wide bg-gold-gradient text-obsidian disabled:opacity-70 disabled:cursor-not-allowed"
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
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 className="text-body-l font-semibold text-ivory mb-2 leading-snug">Revisa tu correo.</h3>
              <p className="text-small text-ivory/70 leading-relaxed mb-5">
                Si los datos coinciden, enviamos instrucciones para restablecer tu contraseña a{" "}
                <span className="text-gold font-medium break-all">{auth.email}</span>.
              </p>

              <button
                type="button"
                onClick={backToLogin}
                className="w-full inline-flex items-center justify-center py-3 rounded-[6px] border border-border-strong/60 text-small font-medium text-ivory hover:text-gold hover:border-gold/40 transition-colors"
              >
                Volver al login
              </button>

              <p className="mt-4 pt-4 border-t border-border-soft text-caption text-ivory/50 leading-relaxed text-center">
                ¿No recibiste el correo? Revisa tu carpeta de spam o{" "}
                <button type="button" onClick={() => setAuth({ kind: "recovery" })} className="text-gold hover:text-gold-soft underline underline-offset-2">
                  intenta de nuevo
                </button>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
