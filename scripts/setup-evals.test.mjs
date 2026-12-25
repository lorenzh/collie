import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const suite = 'evals/development/collie-setup/';
const { evals } = JSON.parse(read(suite + 'evals.json'));
const skill = read('skills/development/collie-setup/SKILL.md');
const template = name => skill.split('### ' + name + '\n')[1].split('```markdown\n')[1].split('```')[0];

test('setup assertions match the exact template, import and surrounding instructions', () => {
  for (const entry of evals) {
    const rule = entry.assertions?.find(a => a.type === 'file.sha256');
    if (!rule) {
      assert.equal(entry.review, undefined, entry.id);
      continue;
    }
    const input = read(suite + entry.files.find(path => path.endsWith('/' + rule.path)));
    const block = entry.id === 'native' ? '' : template(entry.id === 'explicit' ? 'Explicit' : 'Guided project');
    const expected = entry.fixtureDir
      ? input.replace(/<!-- collie-setup:start -->[\s\S]*?<!-- collie-setup:end -->\n/, block)
      : input + block;
    assert.equal(rule.digest, createHash('sha256').update(expected).digest('hex'), entry.id);
  }
});
