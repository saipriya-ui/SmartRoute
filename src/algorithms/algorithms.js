import { CITIES, GRAPH } from "../data/constants";

export function heuristic(a, b) {
  const R = 6371;
  const dLat = ((CITIES[b].lat - CITIES[a].lat) * Math.PI) / 180;
  const dLng = ((CITIES[b].lng - CITIES[a].lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((CITIES[a].lat * Math.PI) / 180) *
      Math.cos((CITIES[b].lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

export function runUCS(src, dst) {
  const pq = [[0, src, [src]]];
  const visited = new Set();
  const steps = [];
  let explored = 0, generated = 1;
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [cost, node, path] = pq.shift();
    if (visited.has(node)) continue;
    visited.add(node); explored++;
    steps.push({ current: node, path: [...path], cost, explored, generated });
    if (node === dst) return { path, cost, steps, explored, generated };
    for (const [nb, w] of GRAPH[node]) {
      if (!visited.has(nb)) { pq.push([cost + w, nb, [...path, nb]]); generated++; }
    }
  }
  return null;
}

export function runAStar(src, dst) {
  const open = [[heuristic(src, dst), 0, src, [src]]];
  const visited = new Set();
  const steps = [];
  let explored = 0, generated = 1;
  while (open.length) {
    open.sort((a, b) => a[0] - b[0]);
    const [, g, node, path] = open.shift();
    if (visited.has(node)) continue;
    visited.add(node); explored++;
    steps.push({ current: node, path: [...path], cost: g, explored, generated });
    if (node === dst) return { path, cost: g, steps, explored, generated };
    for (const [nb, w] of GRAPH[node]) {
      if (!visited.has(nb)) {
        const ng = g + w;
        open.push([ng + heuristic(nb, dst), ng, nb, [...path, nb]]);
        generated++;
      }
    }
  }
  return null;
}

export function runBFS(src, dst) {
  const queue = [[src, [src], 0]];
  const visited = new Set([src]);
  const steps = [];
  let explored = 0, generated = 1;
  while (queue.length) {
    const [node, path, cost] = queue.shift();
    explored++;
    steps.push({ current: node, path: [...path], cost, explored, generated });
    if (node === dst) return { path, cost, steps, explored, generated };
    for (const [nb, w] of GRAPH[node]) {
      if (!visited.has(nb)) { visited.add(nb); queue.push([nb, [...path, nb], cost + w]); generated++; }
    }
  }
  return null;
}

export function runDFS(src, dst) {
  const stack = [[src, [src], 0]];
  const visited = new Set();
  const steps = [];
  let explored = 0, generated = 1;
  while (stack.length) {
    const [node, path, cost] = stack.pop();
    if (visited.has(node)) continue;
    visited.add(node); explored++;
    steps.push({ current: node, path: [...path], cost, explored, generated });
    if (node === dst) return { path, cost, steps, explored, generated };
    for (const [nb, w] of [...GRAPH[node]].reverse()) {
      if (!visited.has(nb)) { stack.push([nb, [...path, nb], cost + w]); generated++; }
    }
  }
  return null;
}

export const ALGORITHMS = {
  "Uniform Cost Search":  runUCS,
  "A* Search":            runAStar,
  "Breadth First Search": runBFS,
  "Depth First Search":   runDFS,
};