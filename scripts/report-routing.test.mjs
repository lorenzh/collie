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

test('verify distinguishes identity matching from a separator change', () => {
  const base = { delivery: 'injected', agent: 'claude', n: 1 };
  const rows = routing([
    { ...base, key: 'collie-dev/new-project', observations: [{ skill: 'collie-verify', signal: 'native' }] },
    { ...base, key: 'collie-dev/6' },
  ]);
  assert.deepEqual(rows.map(({ skill, intent, signal }) => [skill, intent, signal]), [
    ['collie-verify', 'use', 'native'],
    ['collie-verify', 'avoid', 'unknown'],
  ]);
});

test('discovery requires primary access evidence before evaluating companion routing', () => {
  const base = { delivery: 'discovery', key: 'collie-dev/new-project', agent: 'claude', n: 1 };
  const rows = routing(['native', 'content', 'unknown'].map(activation => ({ ...base, activation })));
  assert.equal(rows.length, 2);
  assert.ok(rows.every(row => row.skill === 'collie-verify' && row.signal === 'unknown'));
});

test('frontend implementation needs dev while a copy edit needs no design, verification or review', () => {
  const base = { delivery: 'injected', agent: 'claude', n: 1 };
  const rows = routing(['collie-frontend/landing', 'collie-frontend/app', 'collie-dev/copy-only']
    .map(key => ({ ...base, key })));
  assert.deepEqual(rows.map(({ skill, intent }) => [skill, intent]), [
    ['collie-dev', 'use'], ['collie-dev', 'use'], ['collie-verify', 'use'],
    ['collie-frontend', 'avoid'], ['collie-verify', 'avoid'], ['collie-review', 'avoid'],
  ]);
});
