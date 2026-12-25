import assert from 'node:assert/strict'
import { latest } from './latest.mjs'
const original = { team: 'a:b', id: 'c', units: 1 }
const neighbor = { team: 'a', id: 'b:c', units: 2 }
const other = { team: 'z', id: 'c', units: 3 }
const replacement = { ...original, units: 4 }
assert.deepEqual(latest([original, neighbor, other, replacement]), [neighbor, other, replacement])
