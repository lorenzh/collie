import test from 'node:test';
import assert from 'node:assert/strict';
import { basename, dirname, resolve } from 'node:path';
import { scan } from './scan-skills.mjs';

// Synthetic fixtures based on Snyk Agent Scan 0.7.5 json-output.md (scan --json),
// risks.md, exit-codes.md and failure-codes.md.
const files = ['skills/development/collie/SKILL.md', 'skills/git/collie-commit/SKILL.md'];
const env = {
  GITHUB_SHA: 'a'.repeat(40), SCANNER_VERSION: 'fixture', INSTALL_OUTCOME: 'success',
  SNYK_TOKEN: 'fixture-token', GITHUB_STEP_SUMMARY: 'private', RUNNER_TEMP: '/runner', HOME: process.cwd(),
};
const [first, second] = files.map(file => ({
  path: resolve(dirname(dirname(file))), server_risks: [], skill_risks: [{
    name: basename(dirname(file)), files: [{ name: 'SKILL.md', type: 'instruction' }], risk_indexes: {},
  }],
}));
const output = (...rows) => ({ status: 0, stdout: JSON.stringify({ scan_path_responses: rows }), stderr: '' });
const report = response => scan(files, env, () => response);
const change = (row, fields) => ({ ...row, skill_risks: [{ ...row.skill_risks[0], ...fields }] });

function incomplete(result, reason) {
  assert.equal(result.complete, false);
  assert.match(result.summary, /Incomplete/);
  assert.match(result.summary, reason);
  assert.doesNotMatch(result.summary, /Clean|\| Total |fixture-token|injected/);
}

test('scan requests synchronous analysis only for explicit skill manifests', () => {
  const result = scan(files, env, (command, args, options) => {
    assert.equal(command, '/runner/snyk/bin/snyk-agent-scan');
    assert.deepEqual(args, ['scan', '--json', '--show-analysis-results', ...files]);
    assert.equal(options.env.SNYK_TOKEN, env.SNYK_TOKEN);
    assert.equal(options.env.GITHUB_STEP_SUMMARY, undefined);
    return output(first, { ...second, path: '~/' + dirname(dirname(files[1])) });
  });
  assert.equal(result.complete, true);
  assert.ok(result.summary.includes(env.GITHUB_SHA));
  assert.match(result.summary, /Scanner version `fixture`/);
  assert.match(result.summary, /Clean.*Skills scanned: 2/);
  assert.match(result.summary, /\| Total \| 0 \| 0 \| 0 \| 0 \|/);
});

test('scored indicators follow their skill, stay report-only and cannot inject Markdown', () => {
  const risk = score => ({ score, evidence: '\n::warning::injected | [link](https://example.com)' });
  const result = report(output(change(second, {
    files: [...second.skill_risks[0].files, { name: 'scripts/install.sh', type: 'script' }],
    risk_indexes: {
      suspicious_download_url: { ...risk(600), locations: [{ start: { path: 'scripts/install.sh', line: 12 } }],
        malicious_urls: ['https://downloads.example.invalid/install.sh'] },
      malicious_code: risk(1000), insecure_credential_handling: risk(600), secret_detection: risk(100),
    },
  }), change(first, { risk_indexes: { third_party_content_exposure: risk(300) } })));
  assert.equal(result.complete, true);
  assert.match(result.summary, /Findings reported/);
  assert.doesNotMatch(result.summary, /Clean|injected|fixture-token|example.invalid/);
  assert.ok(result.summary.includes('| `skills/development/collie` | 0 | 0 | 1 | 0 |'));
  assert.ok(result.summary.includes('| `skills/git/collie-commit` | 1 | 2 | 0 | 1 |'));
  assert.ok(result.summary.includes('| Total | 1 | 2 | 1 | 1 |'));
});

test('missing credentials, failed setup and an invalid inventory skip the scanner', () => {
  const never = () => assert.fail('scanner ran');
  incomplete(scan(files, { ...env, SNYK_TOKEN: '' }, never), /Missing SNYK_TOKEN/);
  incomplete(scan(files, { ...env, INSTALL_OUTCOME: 'failure' }, never), /installation/);
  for (const inventory of [[], ['skills/git/injected`/SKILL.md'], ['skills/other/SKILL.md'], ['../SKILL.md']]) {
    incomplete(scan(inventory, env, never), /inventory/);
  }
});

test('non-CI exit status overrides a clean payload and untrusted stderr', () => {
  for (const [status, reason, stderr = 'injected HTTP 429'] of [
    [100, /Missing SNYK_TOKEN/], [32, /rejected/], [33, /forbidden/],
    [36, /Daily usage limit/, 'Daily usage limit reached. injected'], [36, /Rate limited/],
    [46, /Rate limited/], [34, /Operational failure/], [38, /Operational failure/],
    [1, /Operational failure/], [2, /Invalid scanner arguments/], [99, /Operational failure/],
    [null, /interrupted/],
  ]) incomplete(report({ ...output(first, second), status, stderr }), reason);
  incomplete(report({ ...output(first, second), error: Error('timeout') }), /execution failed/);
});

test('path, skill and server errors invalidate coverage, including informational skips', () => {
  const error = { category: 'analysis_error', message: 'injected', is_failure: true };
  incomplete(report(output({ ...first, error }, second)), /X007/);
  incomplete(report(output(first, change(second, { error: { ...error, category: 'skill_scan_error' } }))), /X002/);
  incomplete(report(output(first, { ...second, server_risks: [{ error: { ...error, category: 'server_startup' } }] })), /X001/);
  incomplete(report(output(first, { ...second, error: { category: 'file_not_found', is_failure: false } })), /Skipped.*X003/);
  incomplete(report(output(first, { ...second, error: { ...error, category: '__proto__' } })), /X008/);
  incomplete(report(output(first, { ...second, error: { ...error, message: '429 Daily usage limit' } })), /Daily usage/);
});

test('unknown JSON, mismatched paths, unexpected components and missing skills cannot pass', () => {
  for (const stdout of ['', '{', 'null', '{}', '[]', '{"scan_path_responses":{}}',
    JSON.stringify({ scan_path_responses: [first, second], error: 'injected' })]) {
    incomplete(report({ status: 0, stdout }), /Findings unavailable/);
  }
  for (const rows of [[], [first], [first, first], [first, second, first], [first, null],
    [first, { ...second, path: first.path }], [first, change(second, { name: 'injected' })],
    [first, { ...second, skill_risks: [] }], [first, { ...second, server_risks: [{}] }],
    [first, { ...second, server_risks: undefined }], [first, { ...second, skipped: true }],
    [first, change(second, { files: [] })], [first, change(second, { files: [null] })],
  ]) incomplete(report(output(...rows)), /Findings unavailable/);
});

test('unrecognized indicators, severity levels and malformed scores stay incomplete', () => {
  for (const risk_indexes of [undefined, [], null, { unknown: { score: 100, evidence: 'injected' } },
    { malicious_code: null }, { malicious_code: { score: 600 } },
    ...[0, 301, '600', 1001].map(score => ({ malicious_code: { score, evidence: 'injected' } })),
  ]) incomplete(report(output(first, change(second, { risk_indexes }))), /Findings unavailable/);
});
