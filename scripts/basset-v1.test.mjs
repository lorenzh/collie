import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const project = read('basset-v1.json');
const skills = ['prose', 'dev', 'verify', 'review', 'orchestrate'];
const kinds = {files: 'structure', selection: 'discovery', behavior: 'behavior',
  conversation: 'conversation', effect: 'effectiveness'};
const cases = name => `evals/development/collie-${name}/v1`;

function files(root) {
  return readdirSync(root, {withFileTypes: true}).flatMap(entry => {
    const path = `${root}/${entry.name}`;
    if (entry.isDirectory()) return files(path);
    assert.ok(entry.isFile(), path);
    return path;
  });
}

test('Basset v1 indexes every pilot case exactly once', () => {
  const expected = skills.flatMap(name => Object.keys(kinds).map(key => `${cases(name)}/${key}.json`));
  assert.deepEqual([...project.tests].sort(), expected.sort());
  assert.deepEqual(skills.flatMap(name => files(cases(name))).sort(), expected);
  assert.deepEqual(project.profiles.map(p => p.id), ['astra', 'opus']);
  assert.ok(project.profiles.every(p => p.isolation === 'local-box'));
});

for (const name of skills) {
  test(`Basset v1 keeps the ${name} comparison on the same skill and task`, () => {
    const skill = `skills/development/collie-${name}`;
    const group = {};
    for (const [key, kind] of Object.entries(kinds)) {
      const row = read(`${cases(name)}/${key}.json`);
      assert.equal(row.id, `${name}-${key}`);
      assert.equal(row.kind, kind);
      assert.equal(row.skill, skill);
      assert.deepEqual(row.dependsOn, []);
      assert.equal(row.required, !['selection', 'effect'].includes(key));
      group[key] = row;
    }
    const {selection, behavior, conversation, effect} = group;
    assert.ok(group.files.require.includes(`${skill}/SKILL.md`));
    assert.deepEqual(group.files.require.sort(), files(skill).sort());
    assert.equal(selection.expect, 'loaded');
    for (const item of [selection, behavior, conversation]) assert.equal(item.repeat, 1);
    for (const prompt of [selection.prompt, behavior.prompt, ...conversation.turns.map(t => t.prompt)]) {
      assert.doesNotMatch(prompt, /collie-/i);
    }
    assert.equal(effect.subject, behavior.id);
    assert.equal(effect.metric, 'outcome');
    assert.equal(effect.pairs, 2);
    assert.equal(effect.order, 'balanced');
    assert.equal(behavior.checks.find(rule => rule.key === effect.metric)?.check.op, 'answer.eq');

    // Keep an actual change of decision and reject contradictory answers.
    assert.equal(conversation.turns.length, 3);
    assert.ok(conversation.turns[0].set.some(r => r.check.op === 'workspace.unchanged'));
    const decisions = conversation.turns.map(turn => {
      assert.deepEqual(turn.drop, []);
      const target = turn.set.find(rule => rule.key === 'decision')?.check;
      assert.equal(target?.op, 'answer.contains');
      const forbidden = turn.set.filter(rule => rule.check.op === 'answer.absent');
      assert.ok(forbidden.some(rule => rule.check.text.split('=')[0] === target.text.split('=')[0]));
      assert.ok(forbidden.every(rule => !target.text.includes(rule.check.text)));
      return target.text;
    });
    assert.ok(new Set(decisions).size > 1);
  });
}
