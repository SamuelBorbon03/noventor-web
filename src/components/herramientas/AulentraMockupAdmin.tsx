"use client";

/** AulentraMockupAdmin — dashboard del administrador institucional */
export function AulentraMockupAdmin() {
  const kpis = [
    { label: "Estudiantes activos", value: "1.280", delta: "+42", up: true },
    { label: "Docentes",            value: "87",    delta: "+3",  up: true },
    { label: "Asignaturas",         value: "124",   delta: "—",   up: null },
    { label: "Promedio inst.",      value: "4.2",   delta: "+0.1",up: true },
  ];

  const groups = [
    { name: "Matemáticas 10°",   teacher: "R. Torres",  students: 32, avg: 4.1 },
    { name: "Ciencias 9°",       teacher: "M. García",  students: 28, avg: 3.9 },
    { name: "Literatura 11°",    teacher: "A. López",   students: 30, avg: 4.5 },
    { name: "Historia 8°",       teacher: "P. Vargas",  students: 35, avg: 3.7 },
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
            Panel de administración · Universidad del Pacífico
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg,#4F46E5,#06B6D4)", fontSize: "8px", color: "white", fontWeight: 700 }}>CM</div>
          <span style={{ fontSize: "10px", color: "#64748B" }}>Admin</span>
        </div>
      </div>

      <div style={{ padding: "14px", height: "280px", overflowY: "auto" }}>
        {/* KPIs */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-lg p-3" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)" }}>
              <div style={{ fontSize: "8px", color: "#64748B", marginBottom: "4px", letterSpacing: "0.06em", textTransform: "uppercase" }}>{k.label}</div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "white", lineHeight: 1 }}>{k.value}</div>
              {k.up !== null && (
                <div style={{ fontSize: "9px", color: k.up ? "#86EFAC" : "#FCA5A5", marginTop: "2px" }}>
                  {k.up ? "↑" : "↓"} {k.delta}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Gráfico de asistencia (barras simples) */}
        <div className="rounded-lg p-3 mb-3" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)" }}>
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontSize: "9px", color: "#94A3B8", letterSpacing: "0.06em", textTransform: "uppercase" }}>Asistencia semanal</span>
            <span style={{ fontSize: "9px", color: "#4F46E5" }}>91% promedio</span>
          </div>
          <div className="flex items-end gap-1.5" style={{ height: "40px" }}>
            {[88, 95, 91, 87, 93, 91, 94].map((v, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: `${(v / 100) * 40}px`, background: i === 6 ? "linear-gradient(180deg,#4F46E5,#3B82F6)" : "rgba(79,70,229,0.25)" }} />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {["L","M","M","J","V","S","D"].map((d, i) => (
              <span key={i} style={{ fontSize: "8px", color: "#475569", flex: 1, textAlign: "center" }}>{d}</span>
            ))}
          </div>
        </div>

        {/* Tabla de grupos */}
        <div className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(79,70,229,0.12)" }}>
          <div className="grid grid-cols-4" style={{ background: "rgba(79,70,229,0.1)", padding: "6px 10px" }}>
            {["Grupo", "Docente", "Est.", "Prom."].map((h) => (
              <span key={h} style={{ fontSize: "8px", color: "#64748B", letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</span>
            ))}
          </div>
          {groups.map((g, i) => (
            <div key={g.name} className="grid grid-cols-4"
              style={{ padding: "7px 10px", borderTop: "1px solid rgba(79,70,229,0.06)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
              <span style={{ fontSize: "9px", color: "#CBD5E1" }}>{g.name}</span>
              <span style={{ fontSize: "9px", color: "#64748B" }}>{g.teacher}</span>
              <span style={{ fontSize: "9px", color: "#64748B" }}>{g.students}</span>
              <span style={{ fontSize: "9px", color: g.avg >= 4 ? "#86EFAC" : "#FCD34D" }}>{g.avg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
