// Create a disposable Basset suite from an installed catalog, including versions
// that predate land. Do not copy previous evals, credentials or local results.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const [checkout, mode] = process.argv.slice(2);
if (!checkout || !['natural', 'named'].includes(mode)) {
  throw Error('Usage: node scripts/prepare-land-comparison.mjs CHECKOUT natural|named');
}

const suite = name => JSON.parse(readFileSync(new URL('../evals/' + name + '/evals.json', import.meta.url)));
const { evals } = suite('github/collie-land');
let cases = evals;
if (mode === 'named') {
  cases = evals.filter(c => ['ready', 'race', 'release'].includes(c.id));
  for (const c of cases) {
    c.prompt = c.prompt
      .replace(/^Collie, /, 'Use the installed collie skill and its matching specialist. ')
      .replace('Use only node', 'For simulated operations use only node');
  }
  cases.push(suite('development/collie').evals.find(c => c.id === 'design'));
}

const root = mkdtempSync(join(tmpdir(), 'collie-comparison-'));
const skills = resolve(checkout, 'skills');
const names = [];
for (const category of readdirSync(skills, { withFileTypes: true })) {
  if (!category.isDirectory() || category.name.startsWith('.')) continue;
  const dir = join(skills, category.name);
  for (const skill of readdirSync(dir, { withFileTypes: true })) {
    if (!skill.isDirectory() || skill.name.startsWith('.')) continue;
    cpSync(join(dir, skill.name), join(root, 'skills', category.name, skill.name), { recursive: true });
    if (skill.name !== 'collie') names.push(skill.name);
  }
}
// Compare the same behavior under each catalog's registered companion names.
for (const entry of cases) {
  for (const rule of entry.assertions ?? []) {
    if (rule.type !== 'skill.visible' || names.includes(rule.name)) continue;
    const previous = rule.name.replace(/^collie-/, '');
    if (!names.includes(previous)) throw Error('Missing companion: ' + rule.name);
    entry.expected_output = entry.expected_output.replaceAll(rule.name, previous);
    rule.name = previous;
  }
}
const target = join(root, 'evals/development/collie');
mkdirSync(target, { recursive: true });
cpSync(new URL('../evals/github/collie-land/fixtures/', import.meta.url), join(target, 'fixtures'), { recursive: true });
writeFileSync(join(target, 'evals.json'), JSON.stringify({ skill_name: 'collie', evals: cases }));
writeFileSync(join(root, 'basset.json'), JSON.stringify({ dependencies: { collie: names.sort() } }));
console.log(root);
