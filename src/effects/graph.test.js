import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shortestPath } from './graph.js';

test('takes the cheaper detour, and reports an unreachable goal as no path', () => {
  const links = [[[1, 10], [2, 1]], [[3, 1]], [[1, 1]], [], []];
  assert.deepEqual(shortestPath(links, 0, 3).path, [0, 2, 1, 3]);
  assert.deepEqual(shortestPath(links, 0, 4).path, []);
  assert.deepEqual(shortestPath(links, 2, 2).path, [2]);
});
