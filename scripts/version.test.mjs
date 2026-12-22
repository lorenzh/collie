import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, mkdirSync, copyFileSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

test('version updates all manifests and rejects invalid or older releases', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'collie-version-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  const files = ['package.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json',
    '.grok-plugin/plugin.json', 'skills/.grok-plugin/plugin.json'];
  for (const file of files) {
    mkdirSync(join(cwd, dirname(file)), {recursive:true});
    copyFileSync(file, join(cwd, file));
  }
  const run = version => spawnSync(process.execPath, [fileURLToPath(new URL('version.mjs', import.meta.url)), version], {cwd});
  assert.equal(run('999.0.0').status, 0);
  for (const version of ['v999', '999.00.1', '0.1.0']) assert.notEqual(run(version).status, 0);
  for (const file of files) assert.equal(JSON.parse(readFileSync(join(cwd, file))).version, '999.0.0');
});
