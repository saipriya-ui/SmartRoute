export default function AlgoGraph({ steps, animStep, source, dest }) {
  if (!steps || steps.length === 0)
    return <div style={{ height: 180, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", fontSize: 13 }}>Run an algorithm to see visualization</div>;

  const step = steps[Math.min(animStep, steps.length - 1)];
  if (!step) return null;

  const uniqueVisited = [...new Set(steps.slice(0, animStep + 1).map(s => s.current))];
  const W = 440, H = 160;
  const positions = {};
  uniqueVisited.forEach((city, i) => {
    positions[city] = { x: 30 + (i / Math.max(uniqueVisited.length - 1, 1)) * (W - 60), y: H / 2 };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%" }}>
      {step.path.slice(0, -1).map((city, i) => {
        const a = positions[city], b = positions[step.path[i + 1]];
        if (!a || !b) return null;
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#3b82f6" strokeWidth="2" />;
      })}
      {uniqueVisited.map(city => {
        const { x, y } = positions[city];
        const isStart = city === source, isEnd = city === dest;
        const isCurrent = step.current === city, inPath = step.path.includes(city);
        let fill = "#475569", stroke = "#64748b", textFill = "#94a3b8";
        if      (isStart)   { fill = "#10b981"; stroke = "#34d399"; textFill = "#d1fae5"; }
        else if (isEnd)     { fill = "#ef4444"; stroke = "#f87171"; textFill = "#fee2e2"; }
        else if (isCurrent) { fill = "#f59e0b"; stroke = "#fbbf24"; textFill = "#fef3c7"; }
        else if (inPath)    { fill = "#3b82f6"; stroke = "#60a5fa"; textFill = "#dbeafe"; }
        return (
          <g key={city}>
            <circle cx={x} cy={y} r={16} fill={fill} stroke={stroke} strokeWidth="2" />
            <text x={x} y={y + 4} fill={textFill} fontSize="8" textAnchor="middle" fontWeight="600">{city.slice(0, 3)}</text>
            <text x={x} y={y + 26} fill="#94a3b8" fontSize="8" textAnchor="middle">{city}</text>
          </g>
        );
      })}
    </svg>
  );
}