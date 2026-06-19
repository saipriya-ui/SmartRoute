export function loadLeaflet() {
  return new Promise(resolve => {
    if (window.L) { resolve(window.L); return; }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => resolve(window.L);
    document.head.appendChild(script);
  });
}

export function makeIcon(L, color, label, size = 32) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size + 8}" viewBox="0 0 32 40">
      <circle cx="16" cy="16" r="14" fill="${color}" stroke="white" stroke-width="2.5"/>
      <text x="16" y="21" font-size="9" font-weight="700"
            text-anchor="middle" fill="white" font-family="monospace">${label}</text>
      <polygon points="10,28 22,28 16,40" fill="${color}"/>
    </svg>`;
  return L.divIcon({
    html: svg, className: "",
    iconSize: [size, size + 8], iconAnchor: [size / 2, size + 8],
    popupAnchor: [0, -(size + 8)],
  });
}

export function makeDotIcon(L, color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14">
      <circle cx="7" cy="7" r="6" fill="${color}" stroke="white" stroke-width="1.5"/>
    </svg>`;
  return L.divIcon({ html: svg, className: "", iconSize: [14, 14], iconAnchor: [7, 7] });
}