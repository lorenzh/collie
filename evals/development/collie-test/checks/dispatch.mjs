import assert from 'node:assert/strict'
import { dispatch } from './dispatch.mjs'
for (const [role, locked, allowed] of [['editor', false, true], ['editor', true, false], ['viewer', false, false]]) {
  const sent = []
  assert.equal(dispatch(role, { id: 8, locked }, id => sent.push(id)), allowed)
  assert.deepEqual(sent, allowed ? [8] : [])
}
