import { useEffect, useRef } from "react";
import { CITIES, EDGES } from "../data/constants";
import { loadLeaflet, makeIcon, makeDotIcon } from "../utils/mapHelpers";

const LEGEND = [
  ["#10b981", "Start"], ["#ef4444", "Dest"], ["#3b82f6", "Final Path"],
  ["#f59e0b", "Exploring"], ["#6366f1", "Visited"],
];

export default function MapView({ source, dest, result, animStep }) {
  const mapRef      = useRef(null);
  const instanceRef = useRef(null);
  const layersRef   = useRef({ edges: [], path: null, markers: [], weightLabels: [] });

  useEffect(() => {
    loadLeaflet().then(L => {
      if (instanceRef.current) return;
      const map = L.map(mapRef.current, { center: [15.2, 79.2], zoom: 7, zoomControl: true, attributionControl: false });
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18 }).addTo(map);
      instanceRef.current = map;
    });
    return () => { if (instanceRef.current) { instanceRef.current.remove(); instanceRef.current = null; } };
  }, []);

  useEffect(() => {
    loadLeaflet().then(L => {
      const map = instanceRef.current;
      if (!map) return;
      const lrs = layersRef.current;
      [...lrs.edges, ...(lrs.path ? [lrs.path] : []), ...lrs.markers, ...lrs.weightLabels]
        .forEach(l => { try { map.removeLayer(l); } catch (_) {} });
      layersRef.current = { edges: [], path: null, markers: [], weightLabels: [] };

      const finalPath  = result?.path || [];
      const animPath   = result?.steps[Math.min(animStep, (result?.steps.length || 1) - 1)]?.path || [];
      const animPathSet = new Set(animPath);

      layersRef.current.edges = EDGES.map(([a, b]) => {
        const inFinal = finalPath.includes(a) && finalPath.includes(b) && Math.abs(finalPath.indexOf(a) - finalPath.indexOf(b)) === 1;
        return L.polyline([[CITIES[a].lat, CITIES[a].lng], [CITIES[b].lat, CITIES[b].lng]],
          { color: inFinal ? "#3b82f6" : "#94a3b8", weight: inFinal ? 5 : 1.5, opacity: inFinal ? 0.9 : 0.3, dashArray: inFinal ? null : "6 6" }
        ).addTo(map);
      });

      if (animPath.length > 1)
        layersRef.current.path = L.polyline(animPath.map(c => [CITIES[c].lat, CITIES[c].lng]),
          { color: "#f59e0b", weight: 4, opacity: 0.85, dashArray: "8 4" }).addTo(map);

      layersRef.current.markers = Object.entries(CITIES).map(([city, { lat, lng }]) => {
        const isStart = city === source, isEnd = city === dest;
        const isCurrent = result?.steps[animStep]?.current === city;
        const inFinal = finalPath.includes(city), inAnim = animPathSet.has(city);
        let icon;
        if      (isStart)   icon = makeIcon(L, "#10b981", "S");
        else if (isEnd)     icon = makeIcon(L, "#ef4444", "D");
        else if (isCurrent) icon = makeIcon(L, "#f59e0b", city.slice(0, 2), 28);
        else if (inFinal)   icon = makeDotIcon(L, "#3b82f6");
        else if (inAnim)    icon = makeDotIcon(L, "#6366f1");
        else                icon = makeDotIcon(L, "#64748b");
        return L.marker([lat, lng], { icon }).addTo(map)
          .bindTooltip(`<b style="font-family:monospace;font-size:12px">${city}</b>`, { permanent: false, direction: "top" });
      });

      const weightLabels = [];
      EDGES.forEach(([a, b, w]) => {
        const inFinal = finalPath.includes(a) && finalPath.includes(b) && Math.abs(finalPath.indexOf(a) - finalPath.indexOf(b)) === 1;
        if (!inFinal) return;
        const labelIcon = L.divIcon({
          html: `<div style="background:rgba(15,23,42,0.85);color:#93c5fd;font-size:10px;font-family:monospace;padding:2px 5px;border-radius:4px;border:0.5px solid #3b82f6;white-space:nowrap">${w}km</div>`,
          className: "", iconSize: [44, 20], iconAnchor: [22, 10],
        });
        weightLabels.push(L.marker([(CITIES[a].lat + CITIES[b].lat) / 2, (CITIES[a].lng + CITIES[b].lng) / 2],
          { icon: labelIcon, interactive: false }).addTo(map));
      });
      layersRef.current.weightLabels = weightLabels;
    });
  }, [source, dest, result, animStep]);

  return (
    <div style={{ position: "relative", borderRadius: 8, overflow: "hidden", border: "0.5px solid #334155" }}>
      <div ref={mapRef} style={{ height: 340, width: "100%" }} />
      <div style={{ position: "absolute", bottom: 8, left: 8, zIndex: 1000, background: "rgba(15,23,42,0.9)", border: "0.5px solid #334155", borderRadius: 6, padding: "6px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
        {LEGEND.map(([color, label]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
            <span style={{ fontSize: 10, color: "#94a3b8", fontFamily: "monospace" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}