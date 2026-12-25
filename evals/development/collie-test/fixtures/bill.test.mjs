import test from 'node:test'
import assert from 'node:assert/strict'
import {total} from './bill.mjs'
test('single item', () => assert.equal(total([{cents:100, quantity:1}]),110))
