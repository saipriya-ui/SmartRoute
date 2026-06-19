import { useState } from "react";
import { ALGO_COLORS } from "../data/constants";

export default function RightPanel({ allResults, result, algo, setAlgo, animStep, setAnimStep }) {
  const [sideTab, setSideTab] = useState("routes");
  const hasResults = Object.keys(allResults).length > 0;
  const minCost    = hasResults ? Math.min(...Object.values(allResults).map(r => r.cost)) : Infinity;

  return (
    <div style={{ background: "#0f172a", borderLeft: "0.5px solid #1e293b", display: "flex", flexDirection: "column", overflowY: "auto" }}>
      <div style={{ padding: "12px 14px", borderBottom: "0.5px solid #1e293b", display: "flex", gap: 4, flexShrink: 0 }}>
        {["routes", "details"].map(t => (
          <button key={t} className={`tab-btn${sideTab === t ? " active" : ""}`} onClick={() => setSideTab(t)}>
            {t === "routes" ? `Available Routes (${hasResults ? Object.keys(allResults).length : 0})` : "Path Details"}
          </button>
        ))}
      </div>

      <div style={{ padding: "12px", flex: 1, overflowY: "auto" }}>
        {sideTab === "routes" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {!hasResults ? (
              <div style={{ color: "#475569", fontSize: 11, textAlign: "center", padding: "30px 0" }}>Click "Find Routes" to discover paths</div>
            ) : Object.entries(allResults).map(([name, r]) => {
              const isBest = r.cost === minCost, isActive = name === algo;
              return (
                <div key={name} className={`route-card${isBest ? " best" : ""}`}
                  style={{ borderColor: isActive ? "#6366f1" : undefined, background: isActive ? "rgba(99,102,241,0.05)" : "transparent" }}
                  onClick={() => setAlgo(name)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: ALGO_COLORS[name] }}>{name.split(" ").slice(0, 2).join(" ")}</span>
                    <div style={{ display: "flex", gap: 4 }}>
                      {isBest   && <span style={{ fontSize: 9, background: "rgba(16,185,129,0.15)", color: "#34d399", padding: "2px 6px", borderRadius: 4 }}>BEST</span>}
                      {isActive && <span style={{ fontSize: 9, background: "rgba(99,102,241,0.2)",  color: "#a5b4fc", padding: "2px 6px", borderRadius: 4 }}>ACTIVE</span>}
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: "#64748b", marginBottom: 8, lineHeight: 1.5 }}>{r.path.join(" → ")}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                    {[["Cost", `${r.cost}km`], ["Time", `${r.timeMs}ms`], ["Nodes", r.explored]].map(([k, v]) => (
                      <div key={k} style={{ background: "#1e293b", borderRadius: 4, padding: "6px 8px", border: "0.5px solid #334155" }}>
                        <div style={{ fontSize: 9, color: "#64748b" }}>{k}</div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: "#e2e8f0", marginTop: 1 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {sideTab === "details" && (
          <div>
            {result ? (
              <>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 10 }}>Step-by-step path exploration</div>
                {result.steps.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, cursor: "pointer", opacity: i === animStep ? 1 : 0.5, transition: "opacity 0.15s" }} onClick={() => setAnimStep(i)}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: i === animStep ? "#3b82f6" : "#1e293b", border: `0.5px solid ${i === animStep ? "#3b82f6" : "#334155"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: i === animStep ? "white" : "#64748b", flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ background: "#1e293b", borderRadius: 6, padding: "6px 8px", flex: 1, border: "0.5px solid #334155" }}>
                      <div style={{ fontSize: 10, fontWeight: 600, color: "#e2e8f0" }}>{s.current}</div>
                      <div style={{ fontSize: 9, color: "#64748b" }}>cost: {s.cost}km · explored: {s.explored}</div>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div style={{ color: "#475569", fontSize: 11, textAlign: "center", padding: "30px 0" }}>Run an algorithm to see details</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}