import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routing } from './report-routing.mjs';

test('a correct design can still take a detour through development', () => {
  const base = { delivery: 'injected', agent: 'codex', n: 1, status: 'passed' };
  const observations = [{ skill: 'collie-dev', signal: 'content' }, { skill: 'collie-architect', signal: 'native' }];
  const rows = routing([
    { ...base, key: 'collie/greenfield', observations },
    { ...base, key: 'collie/feasibility' },
    { ...base, key: 'collie/implement', observations: observations.slice(0, 1) },
  ]);
  assert.deepEqual(rows.map(({ key, skill, intent, signal }) => [key, skill, intent, signal]), [
    ['collie/greenfield', 'collie-architect', 'use', 'native'],
    ['collie/greenfield', 'collie-dev', 'avoid', 'content'],
    ['collie/feasibility', 'collie-architect', 'avoid', 'unknown'],
    ['collie/feasibility', 'collie-dev', 'avoid', 'unknown'],
    ['collie/implement', 'collie-dev', 'use', 'content'],
  ]);
});

test('prose signals survive together and a passing answer supplies no access evidence', () => {
  const base = { delivery: 'discovery', activation: 'native', agent: 'claude', n: 1, status: 'passed' };
  const observations = ['unknown', 'native', 'content', 'content'].map(signal => ({ skill: 'collie-prose', signal }));
  const rows = routing([
    { ...base, key: 'collie/unclear', observations: observations.slice(0, 2) },
    { ...base, key: 'collie/idea', observations },
    { ...base, key: 'collie/choice' },
    { ...base, key: 'collie/short', activation: 'unknown', observations },
  ]);
  assert.deepEqual(rows.map(({ key, skill, signal }) => [key, skill, signal]), [
    ['collie/unclear', 'collie-prose', 'native'],
    ['collie/idea', 'collie-prose', 'native'],
    ['collie/idea', 'collie-prose', 'content'],
    ['collie/choice', 'collie-prose', 'unknown'],
  ]);
});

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

test('a new task after a summary needs its specialists while a question about finished work does not', () => {
  const base = { delivery: 'injected', agent: 'claude', n: 1 };
  const rows = routing([
    { ...base, key: 'collie-dev/after-summary', observations: [{ skill: 'collie-review', signal: 'native' }] },
    { ...base, key: 'collie-dev/after-summary-same-task' },
  ]);
  assert.deepEqual(rows.map(({ skill, intent, signal }) => [skill, intent, signal]), [
    ['collie-impact', 'use', 'unknown'], ['collie-review', 'use', 'native'],
    ['collie-impact', 'avoid', 'unknown'], ['collie-review', 'avoid', 'unknown'],
  ]);
});
