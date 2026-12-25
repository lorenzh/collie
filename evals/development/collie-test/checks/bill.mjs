import assert from 'node:assert/strict'
import { total } from './bill.mjs'

assert.equal(total([
  { cents: 3, quantity: 2 },
  { cents: 5, quantity: 1 },
  { cents: 5, quantity: 1 },
  { cents: 50, quantity: 1, voided: true }
]), 19)
