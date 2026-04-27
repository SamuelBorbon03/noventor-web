"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type AdminProfile,
  identifyAdmin,
  authenticateAdmin,
  saveAdminSession,
  loadAdminSession,
} from "@/lib/admin-auth";
import { AdminAvatar } from "@/components/admin/AdminAvatar";

type LoginStep =
  | { kind: "identify"; error?: "invalid" | "unauthorized" }
  | { kind: "authenticate"; profile: AdminProfile; error?: "bad_password" };

/**
 * Login del panel /admin — 2 pasos premium.
 *
 * Paso 1 · Identificación: el usuario ingresa su email. Si el email está
 *          en la whitelist (Miguel o Samuel), avanza al paso 2. Si no,
 *          muestra error sin revelar si el email existe.
 *
 * Paso 2 · Bienvenida: aparece el avatar personalizado con iniciales en
 *          gradiente gold + saludo + campo password. Este es el momento
 *          "somos los CO" del flujo.
 */
export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<LoginStep>({ kind: "identify" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Si ya hay sesión, salta directo al dashboard
  useEffect(() => {
    const existing = loadAdminSession();
    if (existing) {
      router.replace("/admin/dashboard");
      return;
    }
    setHydrated(true);
  }, [router]);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="flex items-center gap-3 text-ivory/40 text-small">
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
            <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          Verificando…
        </div>
      </div>
    );
  }

  const handleIdentify = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    // Pequeño delay para dar sensación de verificación real
    setTimeout(() => {
      const result = identifyAdmin(email);
      if (!result.ok) {
        setStep({ kind: "identify", error: result.reason });
        setBusy(false);
        return;
      }
      setStep({ kind: "authenticate", profile: result.profile });
      setPassword("");
      setBusy(false);
    }, 280);
  };

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    if (step.kind !== "authenticate") return;
    setBusy(true);
    setTimeout(() => {
      const result = authenticateAdmin(step.profile, password);
      if (!result.ok) {
        setStep({ kind: "authenticate", profile: step.profile, error: result.reason });
        setBusy(false);
        return;
      }
      saveAdminSession(result.session);
      router.replace("/admin/dashboard");
    }, 320);
  };

  const resetToIdentify = () => {
    setStep({ kind: "identify" });
    setPassword("");
  };

  return (
    <div className="min-h-screen bg-obsidian relative overflow-hidden flex items-center justify-center px-5 py-12">
      {/* Vignette radial gold sutil */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[880px] rounded-full bg-gold/[0.04] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-gold/[0.03] blur-2xl" />
      </div>
      {/* Grid sutil */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(216,194,156,0.25) 1px,transparent 1px),linear-gradient(90deg,rgba(216,194,156,0.25) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 w-full max-w-[440px]">
        {/* Brand header */}
        <div className="flex flex-col items-center mb-10">
          <Link
            href="/"
            className="group flex items-center gap-3 mb-5"
            aria-label="Volver al sitio público"
          >
            <div className="w-11 h-11 rounded-xl bg-surface-elevated border border-gold/25 flex items-center justify-center shadow-[0_0_30px_rgba(216,194,156,0.18)] group-hover:border-gold/40 transition-colors">
              <Image
                src="/brand/noventor_isotipo_transparent.png"
                alt=""
                width={26}
                height={26}
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80 mb-2">
            Panel de control
          </div>
          <div className="text-h3 font-bold text-ivory tracking-tight">Noventor Holding</div>
          <div className="mt-2 text-caption text-ivory/45 tracking-wide">
            Acceso restringido · Fundadores
          </div>
        </div>

        {/* Tarjeta de login */}
        <div className="relative rounded-card border border-gold/20 bg-surface-elevated/80 backdrop-blur-sm overflow-hidden shadow-lifted">
          <div className="h-[2px] bg-gold-gradient" />

          <div className="px-7 py-8">
            {step.kind === "identify" && (
              <IdentifyStep
                email={email}
                onEmailChange={setEmail}
                onSubmit={handleIdentify}
                error={step.error}
                busy={busy}
              />
            )}
            {step.kind === "authenticate" && (
              <AuthenticateStep
                profile={step.profile}
                password={password}
                onPasswordChange={setPassword}
                onSubmit={handleAuthenticate}
                onSwitchAccount={resetToIdentify}
                error={step.error}
                busy={busy}
              />
            )}
          </div>
        </div>

        {/* Microcopy inferior */}
        <div className="mt-6 text-center text-[11px] text-ivory/30 leading-relaxed">
          Solo los co-fundadores tienen acceso a este panel.
          <br />
          Noventor Holding · {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Paso 1 · Identificación ---------------- */

function IdentifyStep({
  email,
  onEmailChange,
  onSubmit,
  error,
  busy,
}: {
  email: string;
  onEmailChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  error?: "invalid" | "unauthorized";
  busy: boolean;
}) {
  return (
    <form onSubmit={onSubmit} className="animate-[fade-in_200ms_ease-out]">
      <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Paso 1 · Identificación</div>
      <h2 className="text-h3 font-bold text-ivory leading-tight mb-2">Bienvenido de vuelta.</h2>
      <p className="text-small text-ivory/55 mb-6">
        Ingresa tu correo corporativo para continuar.
      </p>

      <label className="block text-caption uppercase tracking-[0.16em] text-ivory/55 mb-2">
        Correo corporativo
      </label>
      <input
        type="email"
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        placeholder="tu@noventor.com"
        autoComplete="email"
        required
        autoFocus
        className="w-full rounded-md bg-obsidian border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/50 transition-colors"
      />

      {error && (
        <div className="mt-3 flex items-start gap-2 text-[12px] text-gold/80">
          <span className="mt-px">●</span>
          <span>
            {error === "invalid" && "Ingresa un correo con formato válido."}
            {error === "unauthorized" && "Este correo no tiene acceso al panel."}
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={busy || !email}
        className="mt-6 w-full rounded-md bg-gold text-obsidian font-semibold text-small tracking-wide py-3.5 hover:bg-gold-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {busy ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
              <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Verificando…
          </>
        ) : (
          <>Continuar →</>
        )}
      </button>
    </form>
  );
}

/* ---------------- Paso 2 · Bienvenida + password ---------------- */

function AuthenticateStep({
  profile,
  password,
  onPasswordChange,
  onSubmit,
  onSwitchAccount,
  error,
  busy,
}: {
  profile: AdminProfile;
  password: string;
  onPasswordChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onSwitchAccount: () => void;
  error?: "bad_password";
  busy: boolean;
}) {
  return (
    <form onSubmit={onSubmit} className="animate-[fade-in_240ms_ease-out]">
      <div className="flex flex-col items-center mb-6">
        <div className="relative mb-4">
          {/* halo detrás del avatar */}
          <div className="absolute inset-0 rounded-full bg-gold/25 blur-xl scale-[1.4] opacity-60" />
          <AdminAvatar profile={profile} size="xl" className="relative" />
        </div>
        <div className="text-[10px] uppercase tracking-[0.24em] text-gold/80 mb-2">Paso 2 · Confirmación</div>
        <h2 className="text-h2 font-bold text-ivory leading-none mb-1.5 text-center">
          Hola, {profile.firstName}.
        </h2>
        <div className="text-small text-ivory/55">{profile.role} · Noventor Holding</div>
      </div>

      <label className="block text-caption uppercase tracking-[0.16em] text-ivory/55 mb-2">
        Contraseña
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => onPasswordChange(e.target.value)}
        placeholder="Tu contraseña"
        autoComplete="current-password"
        required
        autoFocus
        className="w-full rounded-md bg-obsidian border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/50 transition-colors"
      />

      {error && (
        <div className="mt-3 flex items-start gap-2 text-[12px] text-gold/80">
          <span className="mt-px">●</span>
          <span>Contraseña incorrecta. Verifica y vuelve a intentarlo.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={busy || !password}
        className="mt-6 w-full rounded-md bg-gold text-obsidian font-semibold text-small tracking-wide py-3.5 hover:bg-gold-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {busy ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
              <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Ingresando…
          </>
        ) : (
          <>Ingresar al panel</>
        )}
      </button>

      <button
        type="button"
        onClick={onSwitchAccount}
        className="mt-5 w-full text-center text-caption text-ivory/45 hover:text-ivory/70 transition-colors"
      >
        No soy {profile.firstName} · cambiar cuenta
      </button>
    </form>
  );
}
