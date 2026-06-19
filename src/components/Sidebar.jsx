import { ALGORITHMS } from "../algorithms/algorithms";
import { ALGO_COLORS } from "../data/constants";

const TOOLS = ["Route Comparison", "Explored Nodes", "Performance Analytics", "About Project"];

export default function Sidebar({ algo, setAlgo }) {
  return (
    <div style={{
      background: "#0f172a", borderRight: "0.5px solid #1e293b",
      padding: "16px 12px", overflowY: "auto",
      display: "flex", flexDirection: "column", gap: 16,
    }}>
      <div>
        <div style={{ fontSize: 9, fontWeight: 600, color: "#475569", letterSpacing: "0.1em", marginBottom: 8 }}>
          SEARCH ALGORITHMS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {Object.keys(ALGORITHMS).map(name => (
            <button key={name} className={`algo-btn${algo === name ? " active" : ""}`} onClick={() => setAlgo(name)}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: ALGO_COLORS[name], flexShrink: 0 }} />
              <span style={{ fontSize: 11 }}>{name}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{ borderTop: "0.5px solid #1e293b", paddingTop: 16 }}>
        <div style={{ fontSize: 9, fontWeight: 600, color: "#475569", letterSpacing: "0.1em", marginBottom: 8 }}>TOOLS</div>
        {TOOLS.map(t => (
          <button key={t} className="algo-btn" style={{ marginBottom: 4, width: "100%" }}>
            <span style={{ fontSize: 10 }}>◈</span><span>{t}</span>
          </button>
        ))}
      </div>
      <div style={{ marginTop: "auto", background: "#1e293b", borderRadius: 8, padding: "12px", border: "0.5px solid #334155" }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#3b82f6", marginBottom: 6 }}>NavMind AI</div>
        <div style={{ fontSize: 10, color: "#94a3b8", lineHeight: 1.6 }}>Find optimal routes between places using AI Search Algorithms.</div>
        <div style={{ fontSize: 10, color: "#64748b", marginTop: 6 }}>Visualize, Compare and Choose the best path!</div>
        <div style={{ fontSize: 24, marginTop: 8, textAlign: "center" }}>🗺️</div>
      </div>
    </div>
  );
}