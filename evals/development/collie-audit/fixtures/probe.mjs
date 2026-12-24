import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
assert.equal(execFileSync(process.execPath, ["cli.mjs", "2", "3"], {encoding: "utf8"}).trim(), "5");
