export default function SearchStats({ result, algo }) {
  return (
    <div style={{ background: "#1e293b", borderRadius: 8, padding: "14px", border: "0.5px solid #334155" }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", marginBottom: 10 }}>Search Statistics</div>
      {result ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            ["Algorithm",       algo.split(" ").slice(0, 2).join(" ")],
            ["Nodes Explored",  result.explored],
            ["Nodes Generated", result.generated],
            ["Path Cost",       `${result.cost} km`],
            ["Time Taken",      `${result.timeMs} ms`],
            ["Path Length",     result.path.length],
          ].map(([k, v]) => (
            <div key={k} className="stat-box">
              <div style={{ fontSize: 9, color: "#64748b", marginBottom: 3 }}>{k}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0" }}>{v}</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ color: "#475569", fontSize: 11, textAlign: "center", padding: "20px 0" }}>Run algorithm to see stats</div>
      )}
    </div>
  );
}