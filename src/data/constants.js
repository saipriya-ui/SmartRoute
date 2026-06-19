// src/data/constants.js

export const CITIES = {
  Hyderabad:  { lat: 17.385, lng: 78.486 },
  Kurnool:    { lat: 15.828, lng: 78.037 },
  Anantapur:  { lat: 14.683, lng: 77.600 },
  Ongole:     { lat: 15.503, lng: 80.045 },
  Nellore:    { lat: 14.442, lng: 79.987 },
  Bengaluru:  { lat: 12.972, lng: 77.594 },
  Tirupati:   { lat: 13.629, lng: 79.418 },
  Chennai:    { lat: 13.083, lng: 80.270 },
  Vijayawada: { lat: 16.506, lng: 80.648 },
  Guntur:     { lat: 16.307, lng: 80.436 },
};

export const EDGES = [
  ["Hyderabad",  "Kurnool",    212],
  ["Hyderabad",  "Ongole",     270],
  ["Hyderabad",  "Nellore",    290],
  ["Hyderabad",  "Vijayawada", 270],
  ["Kurnool",    "Anantapur",  172],
  ["Kurnool",    "Nellore",    218],
  ["Kurnool",    "Ongole",     180],
  ["Anantapur",  "Bengaluru",  183],
  ["Anantapur",  "Tirupati",   194],
  ["Ongole",     "Nellore",    115],
  ["Ongole",     "Vijayawada",  95],
  ["Nellore",    "Tirupati",   120],
  ["Nellore",    "Chennai",    175],
  ["Bengaluru",  "Chennai",    346],
  ["Bengaluru",  "Tirupati",   245],
  ["Tirupati",   "Chennai",    145],
  ["Vijayawada", "Guntur",      30],
  ["Guntur",     "Ongole",      80],
];

export const ALGO_COLORS = {
  "Uniform Cost Search":  "#3b82f6",
  "A* Search":            "#10b981",
  "Breadth First Search": "#f59e0b",
  "Depth First Search":   "#ef4444",
};

function buildGraph() {
  const g = {};
  Object.keys(CITIES).forEach(c => (g[c] = []));
  EDGES.forEach(([a, b, w]) => { g[a].push([b, w]); g[b].push([a, w]); });
  return g;
}

export const GRAPH = buildGraph();