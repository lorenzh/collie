import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routing } from './report-routing.mjs';

test('companion access is separate from task verdict and silence proves no absence', () => {
  const base = { delivery: 'injected', agent: 'codex', key: 'dev/4', n: 1, status: 'passed' };
  const observations = [{skill:'architect',signal:'content'}, {skill:'impact',signal:'native'}];
  const rows = routing([base, {...base, key:'dev/5', observations, status:'failed'},
    {...base, delivery:'discovery'}, {...base, key:'other'}]);
  assert.deepEqual(rows.map(r => [r.intent,r.signal]), [
    ['avoid','unknown'], ['avoid','unknown'], ['use','content'], ['use','native'],
  ]);
});
