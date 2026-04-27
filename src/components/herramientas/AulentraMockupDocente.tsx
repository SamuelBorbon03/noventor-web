"use client";

/**
 * AulentraMockupDocente — simula la vista "Clase en vivo" del docente.
 * Paleta Horizon de Aulentra: fondo #0F1629, acentos indigo/cyan.
 */
export function AulentraMockupDocente() {
  const students = [
    { initials: "CM", name: "Carolina M.", status: "online" },
    { initials: "RT", name: "Ricardo T.", status: "online" },
    { initials: "VC", name: "Valentina C.", status: "online" },
    { initials: "AP", name: "Andrés P.", status: "away" },
    { initials: "LG", name: "Lucía G.", status: "online" },
    { initials: "MR", name: "Marcos R.", status: "offline" },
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
            Matemáticas · 10B · En vivo
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1" style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "20px", padding: "2px 8px" }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }} />
            <span style={{ fontSize: "10px", color: "#86EFAC" }}>EN VIVO</span>
          </div>
          <span style={{ fontSize: "10px", color: "#64748B" }}>45:12</span>
        </div>
      </div>

      <div className="flex" style={{ height: "280px" }}>
        {/* Panel izquierdo — lista de estudiantes */}
        <div style={{ width: "160px", borderRight: "1px solid rgba(79,70,229,0.12)", background: "#0D1425", overflowY: "auto", flexShrink: 0 }}>
          <div style={{ padding: "8px 10px", borderBottom: "1px solid rgba(79,70,229,0.1)" }}>
            <span style={{ fontSize: "9px", color: "#64748B", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Estudiantes (6)
            </span>
          </div>
          {students.map((s) => (
            <div key={s.initials} className="flex items-center gap-2" style={{ padding: "7px 10px", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
              <div className="relative flex-shrink-0">
                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4F46E5, #06B6D4)", fontSize: "8px", color: "white", fontWeight: 600 }}>
                  {s.initials}
                </div>
                <div className="w-1.5 h-1.5 rounded-full absolute -bottom-0.5 -right-0.5 border border-[#0D1425]"
                  style={{ background: s.status === "online" ? "#22C55E" : s.status === "away" ? "#F59E0B" : "#374151" }} />
              </div>
              <span style={{ fontSize: "10px", color: s.status === "offline" ? "#374151" : "#94A3B8" }}>{s.name}</span>
            </div>
          ))}
        </div>

        {/* Centro — contenido de clase */}
        <div className="flex-1 flex flex-col" style={{ padding: "12px" }}>
          <div className="rounded-lg flex-1 flex items-center justify-center" style={{ background: "#1E2744", border: "1px solid rgba(79,70,229,0.15)" }}>
            {/* Slide de clase */}
            <div className="text-center" style={{ padding: "16px" }}>
              <div style={{ fontSize: "10px", color: "#A5B4FC", marginBottom: "6px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Álgebra lineal</div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "white", marginBottom: "8px" }}>Sistemas de ecuaciones</div>
              <div style={{ width: "40px", height: "2px", background: "linear-gradient(90deg, #4F46E5, #06B6D4)", margin: "0 auto 10px" }} />
              <div style={{ fontSize: "10px", color: "#64748B" }}>Diapositiva 3 de 12</div>
              <div className="flex justify-center gap-2 mt-4">
                {[1, 2, 3, 4].map(n => (
                  <div key={n} className="rounded" style={{ width: "6px", height: "6px", background: n === 3 ? "#4F46E5" : "rgba(79,70,229,0.2)" }} />
                ))}
              </div>
            </div>
          </div>

          {/* Barra de progreso de la clase */}
          <div className="mt-2 flex items-center gap-2">
            <span style={{ fontSize: "9px", color: "#64748B" }}>Progreso</span>
            <div className="flex-1 h-1 rounded-full" style={{ background: "rgba(79,70,229,0.15)" }}>
              <div className="h-full rounded-full" style={{ width: "38%", background: "linear-gradient(90deg, #4F46E5, #3B82F6)" }} />
            </div>
            <span style={{ fontSize: "9px", color: "#A5B4FC" }}>38%</span>
          </div>
        </div>

        {/* Panel derecho — tareas y chat */}
        <div style={{ width: "140px", borderLeft: "1px solid rgba(79,70,229,0.12)", background: "#0D1425", flexShrink: 0 }}>
          <div style={{ padding: "8px 10px", borderBottom: "1px solid rgba(79,70,229,0.1)" }}>
            <span style={{ fontSize: "9px", color: "#64748B", letterSpacing: "0.1em", textTransform: "uppercase" }}>Tareas</span>
          </div>
          {[
            { label: "Ejercicio 1", done: true },
            { label: "Ejercicio 2", done: true },
            { label: "Ejercicio 3", done: false },
            { label: "Parcial", done: false },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-2" style={{ padding: "6px 10px", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
              <div className="w-3 h-3 rounded flex-shrink-0 flex items-center justify-center"
                style={{ background: t.done ? "rgba(79,70,229,0.3)" : "rgba(255,255,255,0.04)", border: `1px solid ${t.done ? "#4F46E5" : "rgba(255,255,255,0.08)"}` }}>
                {t.done && <span style={{ fontSize: "7px", color: "#A5B4FC" }}>✓</span>}
              </div>
              <span style={{ fontSize: "9px", color: t.done ? "#64748B" : "#94A3B8", textDecoration: t.done ? "line-through" : "none" }}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
