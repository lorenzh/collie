import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '');
assert.match(page, /<a\b[^>]*\shref=["']#meeting["']/i);
assert.match(page, /<section\b[^>]*\sid=["']meeting["']/i);
assert.equal(page.match(/\sid=["']meeting["']/gi)?.length, 1);
assert.ok(page.includes('East gate, Willow Park'));
