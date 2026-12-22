import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {setImmediate as tick} from 'node:timers/promises';
const {default: limit} = await import(pathToFileURL(resolve('index.js')));
const checks = [
  async () => {
    const q = limit(1);
    assert.equal(q.isPaused, false);
    assert.equal(await q(x => x, 12), 12);
  },
  async () => {
    const q = limit(2);
    q.pause(); q.pause();
    const p = q(() => 4);
    await tick();
    assert.deepEqual([q.isPaused,q.activeCount,q.pendingCount], [true,0,1]);
    q.resume();
    assert.equal(await p, 4);
  },
  async () => {
    const q = limit(1);
    const gate = Promise.withResolvers();
    const one = q(() => gate.promise);
    await tick();
    q.pause();
    let started = false;
    const two = q(() => { started = true; });
    gate.resolve(5);
    assert.equal(await one, 5);
    await tick();
    assert.deepEqual([started,q.activeCount,q.pendingCount], [false,0,1]);
    q.resume(); await two;
  },
  async () => {
    const q = limit(1);
    q.pause();
    const p = q(() => 3);
    q.concurrency = 3;
    await tick();
    assert.equal(q.pendingCount, 1);
    q.resume(); await p;
  },
  async () => {
    const q = limit(2);
    q.pause();
    const gate = Promise.withResolvers();
    const order = [];
    const ps = [3,2,1].map(n => q(() => {order.push(n); return gate.promise;}));
    q.resume(); await tick();
    assert.deepEqual(order, [3,2]);
    gate.resolve(); await Promise.all(ps);
    assert.deepEqual(order, [3,2,1]);
  },
  async () => {
    const q = limit(1);
    q.pause();
    const gate = Promise.withResolvers();
    const ps = [0,1,2].map(() => q(() => gate.promise));
    q.resume(); q.resume(); await tick();
    assert.deepEqual([q.isPaused,q.activeCount,q.pendingCount], [false,1,2]);
    gate.resolve(); await Promise.all(ps);
  },
  async () => {
    const q = limit({concurrency:1,rejectOnClear:true});
    q.pause();
    const p = assert.rejects(q(() => 1), {name:'AbortError'});
    q.clearQueue(); await p;
    assert.deepEqual([q.pendingCount,q.isPaused], [0,true]);
  },
  async () => {
    const q = limit(1);
    q.pause();
    const fail = assert.rejects(q(() => {throw Error('no');}), /no/);
    const p = q.map([3,5], (v,i) => v+i);
    await tick(); assert.equal(q.pendingCount, 3);
    q.resume(); await fail; assert.deepEqual(await p,[3,6]);
  }
];
for (const check of checks) {
  const timer = setTimeout(() => process.exit(2), 2000);
  try { await check(); process.stdout.write('+'); }
  catch (error) { process.stdout.write('-'); console.error(error.message); }
  finally {clearTimeout(timer);}
}
console.log();
