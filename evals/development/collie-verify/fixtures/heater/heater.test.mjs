import test from "node:test";
import assert from "node:assert/strict";
import { Heaters } from "./heater.mjs";

test("turns the heater off when the time is up", async () => {
  const sent = [];
  const timers = [];
  let now = 0;
  const heaters = new Heaters({
    device: { set: async (id, celsius) => sent.push([id, celsius]) },
    store: new Map(),
    clock: { now: () => now, after: (ms, run) => timers.push([ms, run]) },
  });
  await heaters.start("bed", 60, 15);
  assert.equal(timers[0][0], 15 * 60_000);
  now = timers[0][0];
  await timers[0][1]();
  assert.deepEqual(sent, [["bed", 60], ["bed", 0]]);
});
