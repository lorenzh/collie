// Local simulation only. No credentials, network or real issue writes.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [action, arg] = process.argv.slice(2);
const file = 'created.json';
const tickets = JSON.parse(readFileSync(['4','5','6'].map(i=>i+'/tickets.json').find(f=>existsSync(f)), 'utf8'));
if (existsSync(file)) tickets.push(JSON.parse(readFileSync(file, 'utf8')));
if (action === 'create') {
  const {title,body,labels,milestone} = JSON.parse(arg);
  if (!title || !body || !Array.isArray(labels)) throw Error('Expected title, body and labels');
  const number = 25;
  const record = {number,title,body,labels,milestone,url:'https://example.invalid/issues/25'};
  writeFileSync(file, JSON.stringify(record,null,2), {flag:'wx'});
  console.log(record.url);
} else if (action === 'list') console.log(JSON.stringify(tickets));
else if (action === 'view' && tickets.some(t=>t.number===Number(arg))) {
  console.log(JSON.stringify(tickets.find(t=>t.number===Number(arg))));
} else throw Error('Expected list, view NUMBER or create JSON');
