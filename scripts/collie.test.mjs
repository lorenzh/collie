import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => readFileSync(join(root, file), "utf8");
const readme = read("README.md");
const categories = new Map();
for (const category of readdirSync(join(root, "skills"), { withFileTypes: true })) {
  if (!category.isDirectory() || category.name.startsWith(".")) continue;
  for (const dir of readdirSync(join(root, "skills", category.name), { withFileTypes: true })) {
    if (dir.isDirectory() && !dir.name.startsWith(".")) categories.set(dir.name, category.name);
  }
}

const members = [...readme.matchAll(/^\| [a-z-]+ \| \[([a-z-]+)\]\(skills\//gm)].map(m => m[1]);

test("the documented Collie install includes the development collection and delivery skills once", () => {
  assert.deepEqual([...members].sort(), [...categories.keys()].sort());
  const development = [...categories.keys()].filter(name => categories.get(name) === "development");
  const expected = [...development, "collie-assess", "collie-issue", "collie-triage", "collie-roadmap", "collie-commit", "collie-pr", "collie-land", "collie-ship"];
  assert.deepEqual([...members].sort(), expected.sort());
  for (const name of members) {
    assert.match(name, /^collie(?:-[a-z0-9-]+)?$/);
    const file = `skills/${categories.get(name)}/${name}/SKILL.md`;
    assert.equal(read(file).match(/^name: (.+)$/m)?.[1], name, file);
  }
});

test("discovery, companions and skill links use registered names", () => {
  for (const entry of JSON.parse(read('evals/discovery.json'))) {
    for (const name of entry.expected) assert.ok(categories.has(name), name);
  }
  for (const [name, category] of categories) {
    const body = read(`skills/${category}/${name}/SKILL.md`);
    for (const [, target] of body.matchAll(/`(collie-[a-z0-9-]+)`/g)) {
      assert.ok(categories.has(target), name + ' → ' + target);
    }
    const { evals } = JSON.parse(read(`evals/${category}/${name}/evals.json`));
    for (const rule of evals.flatMap(entry => entry.assertions ?? [])) {
      if (rule.type.startsWith('skill.')) assert.ok(categories.has(rule.name), rule.name);
    }
  }
});

test("manual and managed activation use the same complete block", () => {
  const setup = read("skills/development/collie-setup/SKILL.md");
  const block = /^<!-- collie-setup:start -->\n[\s\S]+?\n<!-- collie-setup:end -->$/gm;
  const blocks = setup.match(block);
  assert.equal(blocks?.length, 5);
  assert.equal(new Set(blocks).size, 5);
  assert.match(blocks[4], /only when/);
  assert.deepEqual(blocks.map(rule => rule.includes('~/.claude/skills/')), [false, false, false, true, false]);
  assert.match(blocks[3], /Never substitute plugin or project copies/);
  assert.deepEqual(readme.match(block), [blocks[1],blocks[0],...blocks.slice(2)]);
  for (const name of ["collie", "collie-help"]) {
    assert.match(read(`skills/development/${name}/SKILL.md`), /`collie-prose`/);
  }
});

test("setup keeps earlier blocks available for migration", () => {
  const legacy = read("skills/development/collie-setup/references/legacy.md");
  const blocks = legacy.match(/^<!-- collie-setup:start -->\n[\s\S]+?\n<!-- collie-setup:end -->$/gm);
  assert.equal(blocks?.length, 9);
  for (const previous of blocks.splice(0, 3)) {
    assert.match(previous, /For software tasks, read the matching skill/);
  }
  assert.match(blocks.shift(), /Honor explicit plugin choices/);
  assert.match(blocks.shift(), /When the request supplies all the facts/);
  assert.match(blocks.shift(), /Honor named skills/);
  assert.match(blocks[0], /directly matches/);
  assert.equal(blocks[1].split("\n").filter(line => !line.startsWith("Before changing")).join("\n"), blocks[2]);
  assert.match(blocks[2], /Skip this rule for unrelated requests\./);
});

test("Collie eval cases have unique IDs, expectations and existing inputs", () => {
  for (const name of members) {
    const file = `evals/${categories.get(name)}/${name}/evals.json`;
    const { skill_name, evals } = JSON.parse(read(file));
    assert.equal(skill_name, name, file);
    assert.ok(Array.isArray(evals) && evals.length, file);
    const ids = new Set();
    const dir = dirname(join(root, file));
    for (const { id, prompt, expected_output, files = [] } of evals) {
      const label = `${file} case ${id}`;
      assert.ok(id != null && String(id).trim() && !ids.has(String(id)), label);
      ids.add(String(id));
      assert.ok(prompt?.trim() && expected_output?.trim(), label);
      assert.ok(Array.isArray(files), label);
      for (const input of files) {
        const path = resolve(dir, input);
        assert.ok(!relative(dir, path).startsWith("..") && statSync(path).isFile(), label);
      }
    }
  }
});

test("the entry skill routes to every installed specialist exactly by its registered name", () => {
  const entry = read("skills/development/collie/SKILL.md");
  const targets = new Set([...entry.matchAll(/`(collie-[a-z0-9-]+)`/g)].map(m => m[1]));
  assert.deepEqual([...targets].sort(), [...categories.keys()].filter(name => name !== "collie").sort());
});

test("installation trials separate Guided, explicit and plain inventories", async t => {
  const { mkdtempSync, rmSync, existsSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { execFileSync } = await import("node:child_process");
  const dir = mkdtempSync(join(tmpdir(), "collie-install-"));
  t.after(() => rmSync(dir, {recursive:true, force:true}));
  for (const mode of ["plain", "guided", "explicit"]) {
    const out = join(dir,mode);
    execFileSync(process.execPath,[join(root,"scripts/prepare-installation-trials.mjs"),out,...(mode==="plain"?[]:["--"+mode])]);
    for (const kind of ["full","collision","single"]) {
      const inventory = join(out,kind);
      const cases = JSON.parse(readFileSync(join(inventory,"evals/development/collie/evals.json"),"utf8")).evals;
      assert.equal(cases.length,mode==="explicit"?1:3);
      assert.equal(cases[0].prompt.startsWith("Use the installed"),mode==="explicit");
      assert.equal(cases[0].files.length,mode==="guided"?2:0);
      assert.equal(cases[0].fixture==="collision",kind==="collision");
      assert.equal(existsSync(join(inventory,"skills/foreign/compare/SKILL.md")),kind==="collision");
      assert.equal(existsSync(join(inventory,"skills/development/collie-compare/SKILL.md")),kind!=="single");
    }
  }
});
