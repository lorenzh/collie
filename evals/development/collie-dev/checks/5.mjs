// Copy into an isolated result workspace after the agent finishes.
import assert from "node:assert/strict";
import { cancel, cancelBatch } from "./orders.mjs";
import { actions, shortcut } from "./menu.mjs";
const orders = [];
const allowed = [];
for (const state of ["open", "closed"])
  for (const imported of [true, false, undefined]) {
    const order = { state, id: orders.length };
    if (imported !== undefined) order.imported = imported;
    orders.push(order);
    const ok = state === "open" && !imported;
    if (ok) allowed.push(order);
    const menu = actions(order);
    if (imported) {
      assert.ok(Array.isArray(menu));
      assert.equal(menu.includes("cancel"), false);
    } else assert.deepEqual(menu, ok ? ["cancel"] : []);
    for (const action of [cancel, (o, s) => shortcut("x", o, s)]) {
      const sent = [];
      assert.equal(
        action(order, (id) => sent.push(id)),
        ok,
      );
      assert.deepEqual(sent, ok ? [order.id] : []);
    }
    assert.equal(
      shortcut("z", order, () => assert.fail()),
      false,
    );
  }
const sent = [];
assert.deepEqual(
  cancelBatch(orders, (id) => sent.push(id)),
  allowed,
);
assert.deepEqual(
  sent,
  allowed.map((o) => o.id),
);
