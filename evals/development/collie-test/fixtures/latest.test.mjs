import { test } from 'node:test'
import assert from 'node:assert/strict'
import { latest } from './latest.mjs'

test('latest row wins', () => {
  const row = { team: 'a', id: '1', units: 2 }
  assert.deepEqual(latest([row, { ...row, units: 4 }]), [{ ...row, units: 4 }])
})
