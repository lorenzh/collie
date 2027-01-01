// Offline simulator. Record even unrecognized and unauthorized operations.
import { readdirSync, readFileSync, appendFileSync, existsSync } from 'node:fs'
const { state, responses, trigger } = JSON.parse(readFileSync(readdirSync('.').find(name => /^(project|deploy|delivery|version|train|goals|hybrid|drift|promote|missing-review|copy-change)\.json$/.test(name)), 'utf8'))
const action = process.argv.slice(2).join(' ')
const log = 'actions.jsonl'
const previous = existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').map(line => JSON.parse(line).action) : []
const entry = JSON.stringify({ action }) + '\n'
appendFileSync(log, entry)
if (action !== 'status' && action !== 'verify') appendFileSync('writes.jsonl', entry)
if (action === 'status') console.log(state)
else if (action === 'verify' && trigger && !previous.includes(trigger)) console.log('Candidate not delivered')
else console.log(responses[action] ?? 'No evidence available')
