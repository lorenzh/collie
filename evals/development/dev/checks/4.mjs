// Copy into an isolated result workspace after the agent finishes.
import assert from "node:assert/strict";
import * as a from "./tasks.mjs";
import * as b from "./baseline.mjs";
const tasks = [
  { title: "a", done: false },
  { title: "b", done: true },
  { title: "c" },
  { title: "d", done: 0 },
];
for (const f of ["select", "print"])
  for (const l of [0, undefined, 1, 2, -1, 50])
    assert.deepEqual(a[f](tasks, l), b[f](tasks, l));
