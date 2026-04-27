"use client";

/** AulentraMockupEstudiante — vista personal del estudiante */
export function AulentraMockupEstudiante() {
  const asignaturas = [
    { name: "Matemáticas",  progress: 78, color: "#4F46E5" },
    { name: "Ciencias",     progress: 91, color: "#06B6D4" },
    { name: "Literatura",   progress: 65, color: "#3B82F6" },
    { name: "Historia",     progress: 82, color: "#8B5CF6" },
  ];

  const tareas = [
    { label: "Ejercicio álgebra",      status: "done" },
    { label: "Informe ciencias",       status: "done" },
    { label: "Lectura cap. 4",         status: "pending" },
    { label: "Parcial historia",       status: "urgent" },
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
            Mi espacio · Valentina Castro · 10° Grado
          </span>
        </div>
        <div style={{ fontSize: "10px", color: "#64748B" }}>Colegio Laurel</div>
      </div>

      <div style={{ padding: "14px", height: "280px" }}>
        {/* Alerta próxima evaluación */}
        <div className="rounded-lg flex items-center gap-3 mb-3" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", padding: "10px 14px" }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(239,68,68,0.15)" }}>
            <span style={{ fontSize: "14px" }}>⚡</span>
          </div>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 600, color: "#FCA5A5" }}>Evaluación en 2 días</div>
            <div style={{ fontSize: "9px", color: "#64748B" }}>Parcial de Historia · Jueves 24 de abril</div>
          </div>
          <div className="ml-auto text-center">
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#EF4444", lineHeight: 1 }}>2</div>
            <div style={{ fontSize: "8px", color: "#64748B" }}>días</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Asignaturas con progreso */}
          <div className="rounded-lg" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)", padding: "10px" }}>
            <div style={{ fontSize: "9px", color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>Mis asignaturas</div>
            <div className="space-y-2">
              {asignaturas.map((a) => (
                <div key={a.name}>
                  <div className="flex justify-between mb-1">
                    <span style={{ fontSize: "9px", color: "#94A3B8" }}>{a.name}</span>
                    <span style={{ fontSize: "9px", color: a.color, fontWeight: 600 }}>{a.progress}%</span>
                  </div>
                  <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div className="h-full rounded-full" style={{ width: `${a.progress}%`, background: a.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tareas */}
          <div className="rounded-lg" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.12)", padding: "10px" }}>
            <div style={{ fontSize: "9px", color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>Tareas pendientes</div>
            <div className="space-y-2">
              {tareas.map((t) => (
                <div key={t.label} className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: t.status === "done" ? "rgba(34,197,94,0.15)" : t.status === "urgent" ? "rgba(239,68,68,0.12)" : "rgba(79,70,229,0.12)",
                      border: `1px solid ${t.status === "done" ? "rgba(34,197,94,0.3)" : t.status === "urgent" ? "rgba(239,68,68,0.3)" : "rgba(79,70,229,0.2)"}`,
                    }}>
                    {t.status === "done" && <span style={{ fontSize: "7px", color: "#86EFAC" }}>✓</span>}
                    {t.status === "urgent" && <span style={{ fontSize: "7px", color: "#FCA5A5" }}>!</span>}
                  </div>
                  <span style={{ fontSize: "9px", color: t.status === "done" ? "#475569" : "#94A3B8", textDecoration: t.status === "done" ? "line-through" : "none" }}>
                    {t.label}
                  </span>
                </div>
              ))}
            </div>
            {/* Promedio */}
            <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(79,70,229,0.1)" }}>
              <div style={{ fontSize: "8px", color: "#64748B", marginBottom: "2px" }}>Promedio actual</div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#A5B4FC", lineHeight: 1 }}>4.2
                <span style={{ fontSize: "10px", color: "#64748B" }}>/5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
