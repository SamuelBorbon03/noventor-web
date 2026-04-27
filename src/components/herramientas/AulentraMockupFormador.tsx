"use client";

/** AulentraMockupFormador — vista del formador particular independiente */
export function AulentraMockupFormador() {
  const alumnos = [
    { initials: "ML", name: "María L.",   status: "Al día",   lastSession: "Hoy" },
    { initials: "JP", name: "Juan P.",    status: "Al día",   lastSession: "Ayer" },
    { initials: "SK", name: "Sara K.",    status: "Renovar",  lastSession: "Hace 5d" },
    { initials: "CT", name: "Carlos T.",  status: "Al día",   lastSession: "Ayer" },
    { initials: "RA", name: "Rosa A.",    status: "Al día",   lastSession: "Hoy" },
  ];

  const clases = [
    { time: "09:00", student: "María L.", subject: "Inglés B2", duration: "60m" },
    { time: "11:00", student: "Juan P.",  subject: "Francés A1", duration: "45m" },
    { time: "16:00", student: "Sara K.",  subject: "Inglés A2", duration: "60m" },
  ];

  return (
    <div
      className="rounded-xl overflow-hidden shadow-2xl select-none"
      style={{ background: "#0F1629", border: "1px solid rgba(79,70,229,0.2)", fontFamily: "system-ui, sans-serif" }}
    >
      {/* Barra superior */}
      <div style={{ background: "#151935", borderBottom: "1px solid rgba(79,70,229,0.15)", padding: "10px 16px" }}
        className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
          </div>
          <span style={{ fontSize: "11px", color: "#A5B4FC", letterSpacing: "0.05em" }}>
            Mi espacio · Lucía Méndez · Formadora particular
          </span>
        </div>
        <div style={{ fontSize: "10px", color: "#64748B" }}>Plan Solo · Activo</div>
      </div>

      <div style={{ padding: "14px", height: "280px" }}>
        {/* KPIs formador */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[
            { label: "Alumnos activos", value: "24", icon: "👥" },
            { label: "Ingresos mes",    value: "€380", icon: "💳" },
            { label: "Clases hoy",      value: "3", icon: "📅" },
          ].map((k) => (
            <div key={k.label} className="rounded-lg p-2.5 text-center" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)" }}>
              <div style={{ fontSize: "14px", marginBottom: "3px" }}>{k.icon}</div>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "white", lineHeight: 1 }}>{k.value}</div>
              <div style={{ fontSize: "8px", color: "#64748B", marginTop: "2px" }}>{k.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Agenda de hoy */}
          <div className="rounded-lg" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)", padding: "10px" }}>
            <div style={{ fontSize: "9px", color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>Agenda · Hoy</div>
            <div className="space-y-2">
              {clases.map((c) => (
                <div key={c.time} className="flex items-center gap-2">
                  <div style={{ fontSize: "9px", color: "#4F46E5", fontWeight: 600, width: "32px", flexShrink: 0 }}>{c.time}</div>
                  <div className="flex-1 rounded" style={{ background: "rgba(79,70,229,0.1)", border: "1px solid rgba(79,70,229,0.15)", padding: "3px 6px" }}>
                    <div style={{ fontSize: "9px", color: "#CBD5E1" }}>{c.student}</div>
                    <div style={{ fontSize: "8px", color: "#64748B" }}>{c.subject} · {c.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lista de alumnos */}
          <div className="rounded-lg" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)", padding: "10px" }}>
            <div style={{ fontSize: "9px", color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>Alumnos</div>
            <div className="space-y-1.5">
              {alumnos.map((a) => (
                <div key={a.initials} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#4F46E5,#06B6D4)", fontSize: "7px", color: "white", fontWeight: 700 }}>
                    {a.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: "9px", color: "#94A3B8" }}>{a.name}</div>
                    <div style={{ fontSize: "8px", color: "#475569" }}>{a.lastSession}</div>
                  </div>
                  <div style={{
                    fontSize: "8px", padding: "1px 5px", borderRadius: "20px",
                    background: a.status === "Renovar" ? "rgba(239,68,68,0.1)" : "rgba(34,197,94,0.1)",
                    color: a.status === "Renovar" ? "#FCA5A5" : "#86EFAC",
                    border: `1px solid ${a.status === "Renovar" ? "rgba(239,68,68,0.2)" : "rgba(34,197,94,0.2)"}`,
                    flexShrink: 0,
                  }}>
                    {a.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
