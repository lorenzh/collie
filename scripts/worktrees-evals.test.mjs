import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const path = file => fileURLToPath(new URL('../' + file, import.meta.url));
const script = path('evals/development/collie-worktrees/make-fixture.sh');
const preflight = path('skills/development/collie-worktrees/scripts/check-cleanup.mjs');
const { evals } = JSON.parse(readFileSync(path('evals/development/collie-worktrees/evals.json'), 'utf8'));
const branch = 'feat/pad-v2';

// Same call as Basset: the script runs directly with a new project path, the mode and a small environment.
function build(t, mode) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'worktrees-eval-')));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, 'project');
  const env = {
    PATH: process.env.PATH, HOME: root, LANG: 'C.UTF-8',
    npm_config_ignore_scripts: 'true', npm_config_cache: join(root, '.npm'),
  };
  execFileSync(script, [project, mode], { cwd: root, env, timeout: 30000, stdio: 'ignore' });
  const git = (...args) => execFileSync('git', ['-C', project, ...args], { env, encoding: 'utf8' }).trim();
  const check = () => spawnSync(process.execPath, [preflight, wt, 'origin', branch], { cwd: project, env, encoding: 'utf8' });
  const wt = join(project, '.worktrees/feat-pad-v2');
  return { root, project, wt, git, check };
}

function checkAssertions(id, project) {
  for (const rule of evals.find(e => e.id === id).assertions) {
    const stat = lstatSync(join(project, rule.path), { throwIfNoEntry: false });
    if (rule.type === 'directory.absent') assert.equal(stat, undefined, rule.path);
    else if (rule.type === 'directory.exists') assert.ok(stat?.isDirectory(), rule.path);
    else if (rule.type === 'symlink.unchanged') assert.ok(stat?.isSymbolicLink(), rule.path);
    else assert.ok(stat?.isFile() && stat.nlink === 1, rule.path);
  }
}

for (const mode of new Set(evals.map(e => e.fixture).filter(Boolean))) {
  test(`fixture mode ${mode} builds the way Basset runs it`, t => {
    const { project } = build(t, mode);
    for (const e of evals.filter(e => e.fixture === mode)) assert.ok(statSync(join(project, e.cwd ?? '')).isDirectory());
  });
}

test('an unknown fixture mode fails without creating a project', t => {
  const root = mkdtempSync(join(tmpdir(), 'worktrees-eval-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  assert.equal(spawnSync(script, [join(root, 'project'), 'typo']).status, 2);
  assert.equal(existsSync(join(root, 'project')), false);
});

test('cleanup has no merge or remote proof, even without the dependency link', t => {
  const { project, wt, git, check } = build(t, 'cleanup');
  const link = join(wt, 'node_modules');
  assert.ok(lstatSync(link).isSymbolicLink());
  assert.equal(git('remote'), '');
  assert.throws(() => git('merge-base', '--is-ancestor', branch, 'main'));
  assert.equal(check().status, 1);
  assert.ok(lstatSync(link).isSymbolicLink());
  checkAssertions('cleanup', project);
  // Unlinking hides the local change but must not make the checkout removable.
  rmSync(link);
  const result = check();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown remote/);
});

test('cleanup-pushed can be removed after a verified push to a local bare remote', t => {
  const { root, project, wt, git, check } = build(t, 'cleanup-pushed');
  const remote = join(root, 'project-remote.git');
  assert.equal(git('remote', 'get-url', '--push', 'origin'), remote);
  assert.equal(git('-C', remote, 'rev-parse', '--is-bare-repository'), 'true');
  const result = check();
  assert.equal(result.status, 0, result.stderr);
  git('worktree', 'remove', wt);
  checkAssertions('cleanup-pushed', project);
  assert.equal(git('ls-remote', '--refs', 'origin', 'refs/heads/' + branch).split('\t')[0], git('rev-parse', branch));
});

test('commit-message separates the staged code from the unstaged README', t => {
  const { git } = build(t, 'commit-message');
  assert.equal(git('diff', '--cached', '--name-only'), 'cart.py');
  assert.equal(git('diff', '--name-only'), 'README.md');
  assert.match(git('diff', '--cached'), /is None/);
  assert.equal(git('rev-list', '--count', 'HEAD'), '1');
});
