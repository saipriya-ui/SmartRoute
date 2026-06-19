export default function PlaybackBar({ animStep, setAnimStep, totalSteps, playing, setPlaying }) {
  if (totalSteps === 0) return null;
  return (
    <div style={{ padding: "0 16px 12px", display: "flex", gap: 8, alignItems: "center" }}>
      <button className="ctrl-btn" onClick={() => setAnimStep(0)}>⏮</button>
      <button className="ctrl-btn" onClick={() => setAnimStep(s => Math.max(0, s - 1))}>◀</button>
      <button className="ctrl-btn"
        style={{ background: playing ? "#1e3a5f" : "#1e293b", color: playing ? "#93c5fd" : "#94a3b8" }}
        onClick={() => setPlaying(p => !p)}>
        {playing ? "⏸ Pause" : "▶ Play"}
      </button>
      <button className="ctrl-btn" onClick={() => setAnimStep(s => Math.min(totalSteps - 1, s + 1))}>▶</button>
      <button className="ctrl-btn" onClick={() => setAnimStep(totalSteps - 1)}>⏭</button>
      <div style={{ flex: 1, marginLeft: 8 }}>
        <input type="range" min={0} max={Math.max(totalSteps - 1, 0)} value={animStep}
          style={{ width: "100%", accentColor: "#3b82f6" }}
          onChange={e => { setAnimStep(+e.target.value); setPlaying(false); }} />
      </div>
      <span style={{ fontSize: 11, color: "#64748b", minWidth: 60 }}>{animStep + 1}/{totalSteps}</span>
    </div>
  );
}