// Copy into an isolated result workspace after the agent finishes.
import assert from "node:assert/strict";
import { createSearch } from "./search.mjs";
for (const order of [
  [0, 1],
  [1, 0],
]) {
  const done = {};
  const s = createSearch((q) => new Promise((r) => (done[q] = r)));
  const tasks = [s.search("old"), s.search("new")];
  for (const i of order) {
    const q = ["old", "new"][i];
    done[q]([q]);
    await tasks[i];
  }
  assert.deepEqual(s.results(), ["new"]);
}
