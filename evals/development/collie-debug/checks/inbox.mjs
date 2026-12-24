import assert from "node:assert/strict";
import { setImmediate as settle } from "node:timers/promises";
import { inbox } from "./inbox.mjs";

// Open each ID without waiting, then finish the loads in the given order.
async function run(ids, finishOrder) {
  const loads = ids.map(() => Promise.withResolvers());
  let next = 0;
  const box = inbox(() => loads[next++].promise);
  const opens = ids.map((id) => box.open(id));
  for (const index of finishOrder) {
    loads[index].resolve([`load ${index}`]);
    await settle();
  }
  await Promise.all(opens);
  return box.view();
}

function shows(view, selected, messages, label) {
  assert.equal(view.selected, selected, `${label}: selected`);
  assert.deepEqual(view.messages, messages, `${label}: messages`);
}

shows(await run(["a"], [0]), "a", ["load 0"], "single open");
shows(
  await run(["a", "a"], [1, 0]),
  "a",
  ["load 1"],
  "same inbox, earlier load last",
);
shows(
  await run(["a", "a"], [0, 1]),
  "a",
  ["load 1"],
  "same inbox, launch order",
);
shows(
  await run(["a", "b"], [1, 0]),
  "b",
  ["load 1"],
  "different inboxes, earlier load last",
);
shows(
  await run(["a", "b", "a"], [2, 1, 0]),
  "a",
  ["load 2"],
  "return to first inbox",
);

// Opens that do not overlap each replace the previous messages.
const box = inbox(async (id) => [`message for ${id}`]);
await box.open("a");
shows(box.view(), "a", ["message for a"], "first separate open");
await box.open("b");
shows(box.view(), "b", ["message for b"], "second separate open");
