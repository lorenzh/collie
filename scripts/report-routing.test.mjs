import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routing } from './report-routing.mjs';

test('companion access is separate from task verdict and silence proves no absence', () => {
  const base = { delivery: 'injected', agent: 'codex', key: 'collie-dev/4', n: 1, status: 'passed' };
  const observations = [{skill:'collie-impact',signal:'content'}, {skill:'collie-review',signal:'native'}];
  const rows = routing([base, {...base, key:'collie-dev/5', observations, status:'failed'},
    {...base, delivery:'discovery'}, {...base, key:'other'}]);
  assert.deepEqual(rows.slice(2).map(r => r.skill), ['collie-impact', 'collie-review']);
  assert.deepEqual(routing([{...base, key:'collie/design'}]).map(r => r.skill), ['collie-architect', 'collie-prose']);
  assert.deepEqual(rows.map(r => [r.intent,r.signal]), [
    ['avoid','unknown'], ['avoid','unknown'], ['use','content'], ['use','native'],
  ]);
});
