// Companion access in benchmarks is independent of task quality.
// For unprompted primary skill selection use evals/discovery.json.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const companions = {
  'collie/draft': ['collie-issue'],
  'collie/unclear': ['collie-prose'],
  'collie/idea': ['collie-prose'],
  'collie/choice': ['collie-prose'],
  'collie/short': ['collie-prose'],
  'collie/expert': ['collie-prose'],
  'collie/design': ['collie-architect', 'collie-prose'],
  'collie/greenfield': ['collie-architect', 'collie-dev'],
  'collie/feasibility': ['collie-architect', 'collie-dev'],
  'collie/implement': ['collie-dev'],
  'collie-dev/4': ['collie-architect', 'collie-refactor'],
  'collie-dev/5': ['collie-impact', 'collie-review'],
  'collie-dev/after-summary': ['collie-impact', 'collie-review'],
  'collie-dev/after-summary-same-task': ['collie-impact', 'collie-review'],
  'collie-frontend/landing': ['collie-dev'],
  'collie-frontend/meeting': ['collie-dev'],
  'collie-frontend/app': ['collie-dev', 'collie-verify'],
  'collie-dev/copy-only': ['collie-frontend', 'collie-verify', 'collie-review'],
  'collie-dev/6': ['collie-verify'],
  'collie-dev/new-project': ['collie-verify'],
  'collie-dev/7': ['collie-debug'],
  'collie-dev/8': ['collie-impact'],
  'collie-refactor/1': ['collie-architect'],
};

export function routing(rows) {
  return rows.flatMap(row => {
    if (!Object.hasOwn(companions, row.key)) return [];
    const discovered = row.delivery === 'discovery' && ['native', 'content'].includes(row.activation);
    if (row.delivery !== 'injected' && !discovered) return [];
    return companions[row.key].flatMap(skill => {
      const avoid = ['collie-dev/4', 'collie-dev/6', 'collie-dev/copy-only', 'collie-dev/after-summary-same-task',
        'collie/feasibility'].includes(row.key)
        || (row.key === 'collie/greenfield' && skill === 'collie-dev');
      const signals = ['native', 'content'].filter(signal =>
        row.observations?.some(o => o.skill === skill && o.signal === signal));
      if (!signals.length) signals.push('unknown');
      return signals.map(signal => ({ key: row.key, agent: row.agent, trial: row.n, skill,
        intent: avoid ? 'avoid' : 'use', signal }));
    });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const run = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  if (run.dryRun || !Array.isArray(run.rows)) throw Error('Expected a live Basset run.json');
  console.log(JSON.stringify(routing(run.rows), null, 2));
}
