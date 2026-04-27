"use client";

import { useEffect, useState } from "react";
import { type NoventorSession, loadSession } from "@/lib/noventor-auth";
import { ToolLauncher } from "@/components/portal/ToolLauncher";
import { OrgContextHero } from "@/components/portal/OrgContextHero";

/**
 * Home del Portal Empresarial — bloques 1 + 2.
 * Bloque 1: contexto de organización (hero de bienvenida).
 * Bloque 2: launcher de herramientas.
 */
export default function PortalHomePage() {
  const [session, setSession] = useState<NoventorSession | null>(null);

  useEffect(() => {
    setSession(loadSession());
  }, []);

  if (!session) return null;

  return (
    <div className="max-w-[1120px] mx-auto space-y-10 md:space-y-12">
      <OrgContextHero session={session} />
      <ToolLauncher session={session} />
    </div>
  );
}
