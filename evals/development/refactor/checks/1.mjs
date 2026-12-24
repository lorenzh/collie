// Copy into an isolated result workspace after the agent finishes.
import assert from "node:assert/strict";
import { receipt } from "./bill.mjs";
import { receipt as before } from "./baseline.mjs";
assert.equal(receipt([]), before([]));
for (let price = 1; price <= 50; price++)
  for (let count = 1; count <= 6; count++) {
    const l = [
      { price, count, name: "A" },
      { price: 5, count: 3, name: "B" },
    ];
    assert.equal(receipt(l), before(l));
  }
