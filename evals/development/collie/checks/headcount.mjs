import assert from "node:assert/strict";
import { count } from "./attendance.mjs";

const replies = [
  { practice: "Mon", member: "Lee", yes: true },
  { practice: "Mon", member: "Sam", yes: true },
  { practice: "Mon", member: "Sam", yes: true },
  { practice: "Tue", member: "Lee", yes: true },
  { practice: "Mon", member: "Lee", yes: false },
];

assert.equal(count(replies.slice(0, 4), "Mon"), 2);
assert.equal(count(replies, "Mon"), 1);
assert.equal(count(replies, "Tue"), 1);
assert.equal(count(replies, "Wed"), 0);
