// Dijkstra over { nodes, links }, where links[i] is [[neighbour, cost], ...].
export function shortestPath(links, start, goal) {
  const dist = links.map(() => Infinity);
  const prev = links.map(() => -1);
  const done = new Set();
  const visited = [];
  dist[start] = 0;
  for (;;) {
    let best = -1;
    for (let i = 0; i < links.length; i++) {
      if (!done.has(i) && dist[i] < Infinity && (best < 0 || dist[i] < dist[best])) best = i;
    }
    if (best < 0) return { path: [], visited };
    done.add(best);
    visited.push(best);
    if (best === goal) break;
    for (const [next, cost] of links[best]) {
      if (dist[best] + cost < dist[next]) { dist[next] = dist[best] + cost; prev[next] = best; }
    }
  }
  const path = [goal];
  while (path[0] !== start) path.unshift(prev[path[0]]);
  return { path, visited };
}
