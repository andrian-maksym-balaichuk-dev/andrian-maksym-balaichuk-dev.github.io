import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answer } from './shell.js';

const steps = [{ command: 'anpcx add fmt' }, { command: 'anpcx build' }];

test('replays recorded commands only, and never invents anpcx output', () => {
  assert.deepEqual(answer('  ANPCX   build ', steps), { step: 1 });
  assert.deepEqual(answer('add fmt', steps), { step: 0 });
  assert.deepEqual(answer('build', steps), { step: 1 });
  assert.match(answer('add boost', steps).lines[0], /not part of this recording/);
  assert.match(answer('anpcx test', steps).lines[0], /not part of this recording/);
  assert.equal(answer('projects', steps).go, 'projects');
  assert.match(answer('<img src=x>', steps).lines[0], /command not found/);
});
