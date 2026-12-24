import assert from "node:assert/strict";
import { record } from "./tickets.mjs";

for (const team of ["one", "two"]) {
  const rows = [
    {team: "one", ticket: 8, status: "open"},
    {team: "two", ticket: 8, status: "open"},
    {team, ticket: 9, status: "open"},
  ];
  const expected = structuredClone(rows);
  expected.find(row => row.team === team && row.ticket === 8).status = "done";
  assert.deepEqual(record(rows, team, 8, "done"), expected);
}
