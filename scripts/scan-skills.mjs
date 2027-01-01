import { spawnSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Agent Scan risks.md defines these exact score levels.
const levels = { Critical: 1000, High: 600, Medium: 300, Low: 100 };
const scores = Object.values(levels);
const indicators = new Set([
  'prompt_injection_skill_instructions', 'suspicious_download_url', 'malicious_code',
  'insecure_credential_handling', 'secret_detection', 'direct_money_access',
  'third_party_content_exposure', 'unverifiable_dependencies', 'modifying_system_services',
  'missing_skill_md',
]);
const failureCodes = {
  server_startup: 'X001', skill_scan_error: 'X002', file_not_found: 'X003',
  unknown_config: 'X004', parse_error: 'X005', server_http_error: 'X006',
  analysis_error: 'X007', user_declined: 'X009',
};

// Backend exit codes ending in 6 include both usage and rate limits.
const dailyLimit = /\bdaily[ _-](?:(?:usage|scan|rate)[ _-])?(?:limit|quota)\b/i;
function limit(message) {
  return dailyLimit.test(message)
    ? 'Daily usage limit reached' : 'Rate limited (HTTP 429, possibly a usage limit)';
}

function exitReason(status, stderr) {
  if (status === 100) return 'Missing SNYK_TOKEN';
  if (status === 2) return 'Invalid scanner arguments or configuration';
  if (status >= 10 && status <= 49) {
    if (status % 10 === 2) return 'SNYK_TOKEN rejected (401)';
    if (status % 10 === 3) return 'Access forbidden (403). Check token permissions and entitlement';
    if (status % 10 === 6) return limit(stderr);
  }
  return Number.isInteger(status) ? `Operational failure (exit ${status})` : 'Scanner interrupted';
}

function operationalError(error) {
  const category = error?.category;
  const code = typeof category === 'string' && Object.hasOwn(failureCodes, category)
    ? failureCodes[category] : 'X008';
  if (code === 'X007' && typeof error.message === 'string') {
    if (dailyLimit.test(error.message) || /\b429\b/.test(error.message)) return limit(error.message);
  }
  // Even an informational skip leaves an explicitly targeted skill unverified.
  return `${error?.is_failure === false ? 'Skipped target' : 'Operational failure'} (${code})`;
}

function record(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function onlyFields(value, fields) {
  return record(value) && Object.keys(value).every(key => fields.includes(key));
}

function validFiles(files) {
  return Array.isArray(files) && files.every(file =>
    onlyFields(file, ['name', 'type']) && typeof file.name === 'string' && file.name &&
    ['instruction', 'script', 'asset'].includes(file.type)) &&
    files.some(file => file.name === 'SKILL.md' && file.type === 'instruction');
}

// One explicit manifest per response. Accept the manifest or its directory as
// the display path. Never render scanner paths, evidence or diagnostics.
function results(files, home, stdout) {
  let response;
  try {
    response = JSON.parse(stdout);
  } catch {
    return 'Invalid scanner JSON';
  }
  const rows = response?.scan_path_responses;
  if (!onlyFields(response, ['scan_path_responses']) || !Array.isArray(rows)) return 'Unknown scan format';

  const targets = new Map(files.map(file => [basename(dirname(file)), file]));
  const counts = new Map();
  for (const row of rows) {
    if (row?.error !== undefined) return operationalError(row.error);
    if (!onlyFields(row, ['path', 'client', 'server_risks', 'skill_risks']) ||
        typeof row.path !== 'string' || (row.client !== undefined && typeof row.client !== 'string') ||
        !Array.isArray(row.server_risks) || !Array.isArray(row.skill_risks)) return 'Invalid scan path';
    for (const component of [...row.server_risks, ...row.skill_risks]) {
      if (component?.error !== undefined) return operationalError(component.error);
    }
    if (row.server_risks.length || row.skill_risks.length !== 1) return 'Unexpected scan scope';

    const skill = row.skill_risks[0];
    const file = targets.get(skill?.name);
    const path = home && row.path.startsWith('~/') ? resolve(home, row.path.slice(2)) : resolve(row.path);
    if (!file || counts.has(file) || (path !== resolve(file) && path !== resolve(dirname(file)))) {
      return 'Unexpected or duplicate skill';
    }
    if (!onlyFields(skill, ['name', 'files', 'risk_indexes']) ||
        !record(skill.risk_indexes) || !validFiles(skill.files)) return 'Invalid skill result';

    const totals = scores.map(() => 0);
    for (const [name, risk] of Object.entries(skill.risk_indexes)) {
      const index = scores.indexOf(risk?.score);
      if (!indicators.has(name) || index < 0 || typeof risk.evidence !== 'string') return 'Unknown risk or score';
      totals[index]++;
    }
    counts.set(file, totals);
  }
  return counts.size === files.length ? counts : 'Missing skill results';
}

export function scan(files, env, run = spawnSync) {
  const { GITHUB_SHA, SCANNER_VERSION, SNYK_TOKEN, INSTALL_OUTCOME } = env;
  const header = `## Snyk Agent Scan\n\nCommit \`${GITHUB_SHA}\` | Scanner version \`${SCANNER_VERSION}\`\n`;
  function incomplete(reason) {
    return { complete: false, summary: [header, `**Incomplete**. ${reason}.\n`,
      `Skills targeted: ${files.length}. Findings unavailable.\n`].join('\n') };
  }
  if (!SNYK_TOKEN?.trim()) return incomplete('Missing SNYK_TOKEN');
  if (INSTALL_OUTCOME !== 'success') return incomplete('Check skill files and scanner installation');
  if (!files.length || files.some(file => !/^skills\/[a-z-]+\/[a-z0-9-]+\/SKILL\.md$/.test(file))) {
    return incomplete('Empty or invalid skill inventory');
  }

  // Explicit paths disable agent discovery. Non-interactive --ci requires MCP consent.
  const result = run(`${env.RUNNER_TEMP}/snyk/bin/snyk-agent-scan`,
    ['scan', '--json', '--show-analysis-results', ...files], {
      env: { PATH: env.PATH, HOME: env.HOME, SNYK_TOKEN },
      encoding: 'utf8', timeout: 600_000, maxBuffer: 8 * 1024 * 1024,
    });
  if (result.error) return incomplete('Scanner execution failed');
  if (result.status !== 0) return incomplete(exitReason(result.status, result.stderr));
  const counts = results(files, env.HOME, result.stdout);
  if (typeof counts === 'string') return incomplete(counts);

  const totals = scores.map((_, i) => files.reduce((n, file) => n + counts.get(file)[i], 0));
  const verdict = totals.some(Boolean) ? 'Findings reported' : 'Clean';
  const table = files.map(file => `| \`${dirname(file)}\` | ${counts.get(file).join(' | ')} |`);
  return { complete: true, summary: [header, `**${verdict}**. Skills scanned: ${files.length}.\n`,
    `| Skill | ${Object.keys(levels).join(' | ')} |`, '| --- | ---: | ---: | ---: | ---: |',
    ...table, `| Total | ${totals.join(' | ')} |\n`].join('\n') };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { complete, summary } = scan(process.argv.slice(2), process.env);
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  if (!complete) process.exitCode = 1;
}
