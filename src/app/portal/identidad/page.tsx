"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { type NoventorSession, loadSession } from "@/lib/noventor-auth";
import { IdentityPanel } from "@/components/portal/IdentityPanel";

export default function PortalIdentidadPage() {
  const router = useRouter();
  const [session, setSession] = useState<NoventorSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const s = loadSession();
    if (!s) { router.replace("/"); return; }
    if (!s.user.roles.includes("admin_org")) { router.replace("/portal"); return; }
    setSession(s);
    setReady(true);
  }, [router]);

  if (!ready || !session) return null;
  return (
    <div className="max-w-[1120px] mx-auto">
      <IdentityPanel session={session} />
    </div>
  );
}
