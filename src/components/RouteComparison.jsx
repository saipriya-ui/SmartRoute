import { ALGO_COLORS } from "../data/constants";

export default function RouteComparison({ allResults, algo }) {
  const hasResults = Object.keys(allResults).length > 0;
  const minCost = hasResults ? Math.min(...Object.values(allResults).map(r => r.cost)) : 0;
  const maxCost = hasResults ? Math.max(...Object.values(allResults).map(r => r.cost)) : 1;

  return (
    <div style={{ background: "#1e293b", borderRadius: 8, padding: "14px", border: "0.5px solid #334155" }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", marginBottom: 10 }}>Route Comparison · Cost</div>
      {hasResults ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {Object.entries(allResults).map(([name, r]) => {
            const pct = (r.cost / maxCost) * 100;
            const isBest = r.cost === minCost;
            return (
              <div key={name}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 3 }}>
                  <span style={{ color: algo === name ? "#93c5fd" : "#94a3b8" }}>{name.split(" ").slice(0, 2).join(" ")}</span>
                  <span style={{ color: isBest ? "#34d399" : "#e2e8f0", fontWeight: isBest ? 600 : 400 }}>{r.cost} km {isBest ? "★" : ""}</span>
                </div>
                <div style={{ height: 6, background: "#334155", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: ALGO_COLORS[name], borderRadius: 3, transition: "width 0.3s" }} />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ color: "#475569", fontSize: 11, textAlign: "center", padding: "20px 0" }}>Run algorithms to compare</div>
      )}
    </div>
  );
}