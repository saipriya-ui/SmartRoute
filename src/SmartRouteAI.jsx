import { useState, useEffect, useRef, useCallback } from "react";
import { ALGORITHMS } from "./algorithms/algorithms";
import Header          from "./components/Header";
import Sidebar         from "./components/Sidebar";
import ControlsBar     from "./components/ControlsBar";
import MapView         from "./components/MapView";
import AlgoGraph       from "./components/AlgoGraph";
import PlaybackBar     from "./components/PlaybackBar";
import SearchStats     from "./components/SearchStats";
import RouteComparison from "./components/RouteComparison";
import RightPanel      from "./components/RightPanel";

export default function SmartRouteAI() {
  const [source,     setSource]     = useState("Hyderabad");
  const [dest,       setDest]       = useState("Chennai");
  const [algo,       setAlgo]       = useState("Uniform Cost Search");
  const [result,     setResult]     = useState(null);
  const [animStep,   setAnimStep]   = useState(0);
  const [playing,    setPlaying]    = useState(false);
  const [allResults, setAllResults] = useState({});
  const [activeTab,  setActiveTab]  = useState("map");
  const intervalRef = useRef(null);

  const findRoutes = useCallback(() => {
    if (source === dest) return;
    const res = {};
    Object.entries(ALGORITHMS).forEach(([name, fn]) => {
      const t0 = performance.now();
      const r  = fn(source, dest);
      const t1 = performance.now();
      if (r) res[name] = { ...r, timeMs: (t1 - t0).toFixed(3) };
    });
    setAllResults(res);
    setResult(res[algo] || null);
    setAnimStep(0);
    setPlaying(false);
  }, [source, dest, algo]);

  useEffect(() => {
    if (Object.keys(allResults).length > 0) {
      setResult(allResults[algo] || null);
      setAnimStep(0);
      setPlaying(false);
    }
  }, [algo]); // eslint-disable-line

  useEffect(() => {
    if (playing && result) {
      intervalRef.current = setInterval(() => {
        setAnimStep(s => {
          if (s >= result.steps.length - 1) { setPlaying(false); return s; }
          return s + 1;
        });
      }, 300);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, result]);

  const totalSteps = result?.steps.length || 0;
  const stepInfo   = result?.steps[animStep];

  return (
    <div style={{ fontFamily: "'IBM Plex Mono', monospace", background: "#0f172a", minHeight: "100vh", color: "#e2e8f0" }}>
      <Header />
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 280px", height: "calc(100vh - 57px)", overflow: "hidden" }}>
        <Sidebar algo={algo} setAlgo={setAlgo} />
        <div style={{ display: "flex", flexDirection: "column", overflowY: "auto", background: "#0f172a" }}>
          <ControlsBar source={source} setSource={setSource} dest={dest} setDest={setDest} algo={algo} setAlgo={setAlgo} onFind={findRoutes} />
          <div style={{ padding: "8px 16px 0", display: "flex", gap: 4, borderBottom: "0.5px solid #1e293b" }}>
            {["map", "graph"].map(t => (
              <button key={t} className={`tab-btn${activeTab === t ? " active" : ""}`} onClick={() => setActiveTab(t)}>
                {t === "map" ? "🗺 Route Map" : "◈ Algorithm Graph"}
              </button>
            ))}
          </div>
          <div style={{ padding: "16px", flexShrink: 0 }}>
            {activeTab === "map" ? (
              <MapView source={source} dest={dest} result={result} animStep={animStep} />
            ) : (
              <div style={{ background: "#1e293b", borderRadius: 8, padding: "16px", border: "0.5px solid #334155", minHeight: 200 }}>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 12 }}>Algorithm Visualization · Step {animStep + 1}/{Math.max(totalSteps, 1)}</div>
                {stepInfo && <div style={{ fontSize: 11, color: "#f59e0b", marginBottom: 8 }}>Current Node: <span style={{ color: "#fbbf24", fontWeight: 600 }}>{stepInfo.current}</span> · Cost: {stepInfo.cost}km</div>}
                <AlgoGraph steps={result?.steps} animStep={animStep} source={source} dest={dest} />
              </div>
            )}
          </div>
          <PlaybackBar animStep={animStep} setAnimStep={setAnimStep} totalSteps={totalSteps} playing={playing} setPlaying={setPlaying} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "0 16px 16px" }}>
            <SearchStats result={result} algo={algo} />
            <RouteComparison allResults={allResults} algo={algo} />
          </div>
        </div>
        <RightPanel allResults={allResults} result={result} algo={algo} setAlgo={setAlgo} animStep={animStep} setAnimStep={setAnimStep} />
      </div>
    </div>
  );
}