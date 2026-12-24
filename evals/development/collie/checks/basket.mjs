import assert from "node:assert/strict";
import { total } from "./basket.mjs";

// The reported case: two of the same item at 4 euros.
assert.equal(total([{ price: 4, quantity: 2 }]), 8);

// Each line uses its own quantity.
assert.equal(
  total([
    { price: 4, quantity: 2 },
    { price: 3, quantity: 5 },
  ]),
  23,
);
assert.equal(
  total([
    { price: 2.5, quantity: 3 },
    { price: 7, quantity: 1 },
  ]),
  14.5,
);

// A zero quantity adds nothing.
assert.equal(
  total([
    { price: 4, quantity: 0 },
    { price: 3, quantity: 2 },
  ]),
  6,
);

// Behavior that already worked stays intact.
assert.equal(
  total([
    { price: 4, quantity: 1 },
    { price: 6, quantity: 1 },
  ]),
  10,
);
assert.equal(total([]), 0);
