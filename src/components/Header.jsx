export default function Header() {
  return (
    <div style={{
      background: "#0f172a", borderBottom: "0.5px solid #1e293b",
      padding: "12px 20px", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: 57, flexShrink: 0,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32,
          background: "linear-gradient(135deg,#3b82f6,#6366f1)",
          borderRadius: 8, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 16,
        }}>🧭</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", letterSpacing: "-0.3px" }}>NavMind AI</div>
          <div style={{ fontSize: 10, color: "#64748b" }}>Intelligent Route Optimization</div>
        </div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "-0.3px" }}>
        SMART ROUTE FINDER
      </div>
      <div style={{
        background: "#1e293b", border: "0.5px solid #3b82f6", borderRadius: 6,
        padding: "6px 14px", fontSize: 11, color: "#93c5fd", cursor: "pointer", fontWeight: 500,
      }}>How It Works →</div>
    </div>
  );
}