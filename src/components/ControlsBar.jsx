import { CITIES } from "../data/constants";
import { ALGORITHMS } from "../algorithms/algorithms";

export default function ControlsBar({ source, setSource, dest, setDest, algo, setAlgo, onFind }) {
  const cities = Object.keys(CITIES);
  return (
    <div style={{
      padding: "12px 16px", borderBottom: "0.5px solid #1e293b",
      display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap", flexShrink: 0,
    }}>
      <div style={{ flex: 1, minWidth: 120 }}>
        <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Source</div>
        <select value={source} onChange={e => setSource(e.target.value)}>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={{ flex: 1, minWidth: 120 }}>
        <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Destination</div>
        <select value={dest} onChange={e => setDest(e.target.value)}>
          {cities.filter(c => c !== source).map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={{ flex: 1, minWidth: 150 }}>
        <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Algorithm</div>
        <select value={algo} onChange={e => setAlgo(e.target.value)}>
          {Object.keys(ALGORITHMS).map(a => <option key={a}>{a}</option>)}
        </select>
      </div>
      <button className="find-btn" onClick={onFind}>Find Routes ▶</button>
    </div>
  );
}