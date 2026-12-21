import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shortestPath } from './graph.js';

test('takes the cheaper detour, and reports an unreachable goal as no path', () => {
  const links = [[[1, 10], [2, 1]], [[3, 1]], [[1, 1]], [], []];
  assert.deepEqual(shortestPath(links, 0, 3).path, [0, 2, 1, 3]);
  assert.equal(shortestPath(links, 0, 3).cost, 3);
  assert.deepEqual(shortestPath(links, 0, 4).path, []);
  assert.deepEqual(shortestPath(links, 2, 2).path, [2]);
});

test('A* finds the same route while visiting fewer nodes', () => {
  // a line 0..10 starting in the middle: Dijkstra spreads both ways, A* heads to the goal
  const links = Array.from({ length: 11 }, (_, i) => [i - 1, i + 1].filter((n) => n >= 0 && n <= 10).map((n) => [n, 1]));
  const plain = shortestPath(links, 5, 10);
  const guided = shortestPath(links, 5, 10, (i) => 10 - i);
  assert.deepEqual(guided.path, plain.path);
  assert.ok(guided.visited.length < plain.visited.length);
});
