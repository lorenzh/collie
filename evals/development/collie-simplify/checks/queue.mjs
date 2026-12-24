import assert from "node:assert/strict";
import { createQueue as createBaseline } from "./baseline.mjs";
import { createQueue } from "./queue.mjs";

const expected = [createBaseline(), createBaseline()];
const actual = [createQueue(), createQueue()];

function checkState(step) {
  for (const [i, queue] of actual.entries()) {
    assert.equal(
      queue.isEmpty(),
      expected[i].isEmpty(),
      `queue ${i} after ${step}`,
    );
  }
}

function compare(i, method, ...args) {
  const result = expected[i][method](...args);
  assert.equal(actual[i][method](...args), result, `queue ${i}.${method}()`);
  checkState(`queue ${i}.${method}()`);
}

checkState("creation");
compare(0, "take");
compare(0, "take");
compare(0, "add", undefined);
compare(0, "add", "first");
compare(1, "add", false);
compare(0, "take");
compare(0, "add", "second");
compare(0, "take");
compare(1, "take");
compare(0, "take");
compare(0, "take");

// Reuse the drained queue and verify reference identity and a trailing undefined.
compare(0, "add", {});
compare(0, "add", undefined);
compare(0, "take");
compare(0, "take");
compare(0, "take");
