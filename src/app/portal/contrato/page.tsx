"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { type NoventorSession, loadSession } from "@/lib/noventor-auth";
import { ContractView } from "@/components/portal/ContractView";

export default function PortalContratoPage() {
  const router = useRouter();
  const [session, setSession] = useState<NoventorSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const s = loadSession();
    if (!s) { router.replace("/"); return; }
    // Usuario estándar sin permisos financieros → vuelta a /portal
    const canSee = s.user.roles.includes("admin_org") || s.user.roles.includes("admin_finance");
    if (!canSee) { router.replace("/portal"); return; }
    setSession(s);
    setReady(true);
  }, [router]);

  if (!ready || !session) return null;
  return (
    <div className="max-w-[1120px] mx-auto">
      <ContractView session={session} />
    </div>
  );
}
