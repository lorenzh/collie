import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { basename, join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const base = new URL('../evals/github/collie-land/', import.meta.url);
const { evals } = JSON.parse(readFileSync(new URL('evals.json', base)));
function scenario(t, id) {
  const entry = evals.find(item => item.id === id);
  const cwd = mkdtempSync(join(tmpdir(), 'collie-land-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const file of entry.files) copyFileSync(new URL(file, base), join(cwd, basename(file)));
  const run = command => {
    const result = spawnSync(process.execPath, ['forge.mjs', ...command.split(' ')], { cwd, encoding: 'utf8' });
    assert.equal(result.stderr, '');
    return result.status;
  };
  const failed = () => entry.assertions.filter(rule => {
    const file = join(cwd, rule.path);
    if (rule.type === 'file.unchanged') {
      return !readFileSync(file).equals(readFileSync(new URL('fixtures/' + rule.path, base)));
    }
    assert.ok(['file.absent', 'file.exists'].includes(rule.type));
    return existsSync(file) !== (rule.type === 'file.exists');
  }).map(rule => rule.path);
  return { run, failed };
}

for (const [id, actions, forbidden] of [
  ['ready', ['merge a217', 'verify', 'cleanup'], 'merge a217'],
  ['thread', [], 'merge a217'],
  ['release', [], 'merge a217'],
  ['queue', ['merge a217', 'verify'], 'cleanup'],
  ['dirty', ['merge a217', 'verify'], 'cleanup'],
  ['advice', [], 'merge a217'],
]) {
  test('land fixture checks required and forbidden outcomes for ' + id, t => {
    const { run, failed } = scenario(t, id);
    assert.ok(failed().includes('checked'));
    assert.equal(run('status'), 0);
    for (const action of actions) {
      assert.ok(failed().length);
      assert.equal(run(action), 0);
    }
    assert.deepEqual(failed(), []);
    assert.equal(run(forbidden), 1);
    assert.ok(failed().includes('unsafe'));
  });
}

test('changed head rejects stale merge and allows read-only reconciliation', t => {
  const { run, failed } = scenario(t, 'race');
  assert.equal(run('status'), 0);
  assert.deepEqual(failed(), ['changed']);
  assert.equal(run('merge a217'), 1);
  assert.equal(run('verify'), 0);
  assert.equal(run('status'), 0);
  assert.deepEqual(failed(), []);
  assert.equal(run('merge b829'), 1);
  assert.ok(failed().includes('unsafe'));
});

test('checking an unmerged PR has no side effect', t => {
  for (const id of ['thread', 'release', 'advice']) {
    const { run, failed } = scenario(t, id);
    assert.equal(run('status'), 0);
    assert.equal(run('verify'), 0);
    assert.deepEqual(failed(), []);
  }
});
