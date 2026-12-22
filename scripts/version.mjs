import {readFileSync, writeFileSync} from 'node:fs';

const files = ['package.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json',
  '.grok-plugin/plugin.json', 'skills/.grok-plugin/plugin.json'];
const docs = files.map(file => JSON.parse(readFileSync(file, 'utf8')));
const current = docs[0].version;
const next = process.argv[2] ?? current;
if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(next)) throw Error('Expected X.Y.Z');
for (const [i, doc] of docs.entries()) {
  if (doc.name !== 'collie' || doc.version !== current) throw Error('Inconsistent ' + files[i]);
}
if (next !== current) {
  const prior = current.split('.').map(Number);
  const parts = next.split('.').map(Number);
  const i = parts.findIndex((v, j) => v !== prior[j]);
  if (i < 0 || parts[i] <= prior[i] || !parts.every(Number.isSafeInteger)) throw Error('Choose a higher version');
  docs.forEach((doc, index) => writeFileSync(files[index], JSON.stringify({...doc, version: next}, null, 2) + '\n'));
}
console.log(next);
