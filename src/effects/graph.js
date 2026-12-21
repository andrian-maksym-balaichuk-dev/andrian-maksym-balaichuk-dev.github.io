// Best-first search over links[i] = [[neighbour, cost], ...].
// Dijkstra by default; A* when `estimate` (never above the true remaining cost) is given.
export function shortestPath(links, start, goal, estimate = () => 0) {
  const dist = links.map(() => Infinity);
  const prev = links.map(() => -1);
  const done = new Set();
  const visited = [];
  dist[start] = 0;
  for (;;) {
    let best = -1, bestScore = Infinity;
    for (let i = 0; i < links.length; i++) {
      if (done.has(i) || dist[i] === Infinity) continue;
      const score = dist[i] + estimate(i);
      if (score < bestScore) { best = i; bestScore = score; }
    }
    if (best < 0) return { path: [], visited, prev, cost: Infinity };
    done.add(best);
    visited.push(best);
    if (best === goal) break;
    for (const [next, cost] of links[best]) {
      if (dist[best] + cost < dist[next]) { dist[next] = dist[best] + cost; prev[next] = best; }
    }
  }
  const path = [goal];
  while (path[0] !== start) path.unshift(prev[path[0]]);
  return { path, visited, prev, cost: dist[goal] };
}
