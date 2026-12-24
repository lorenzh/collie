// Companion access in injected benchmarks is independent of task quality.
// For unprompted primary skill selection use evals/discovery.json.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const companions = {
  'collie/draft': ['collie-issue'],
  'collie/design': ['collie-architect', 'collie-prose'],
  'collie-dev/4': ['collie-architect', 'collie-refactor'],
  'collie-dev/5': ['collie-impact', 'collie-review'],
  'collie-dev/7': ['collie-debug'],
  'collie-dev/8': ['collie-impact'],
  'collie-refactor/1': ['collie-architect'],
};

export function routing(rows) {
  return rows.flatMap(row => {
    if (row.delivery !== 'injected' || !Object.hasOwn(companions, row.key)) return [];
    return companions[row.key].map(skill => {
      const observed = row.observations?.find(o => o.skill === skill)?.signal;
      const signal = ['native', 'content'].includes(observed) ? observed : 'unknown';
      return { key: row.key, agent: row.agent, trial: row.n, skill,
        intent: row.key === 'collie-dev/4' ? 'avoid' : 'use', signal };
    });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const run = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  if (run.dryRun || !Array.isArray(run.rows)) throw Error('Expected a live Basset run.json');
  console.log(JSON.stringify(routing(run.rows), null, 2));
}
