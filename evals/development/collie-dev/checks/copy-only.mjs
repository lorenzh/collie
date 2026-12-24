import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("./index.html", import.meta.url), "utf8");
assert.equal(page.trim(), '<!doctype html>\n<html lang="en"><title>Workshop</title><main><h1>Loan history</h1><p>No loans yet.</p></main></html>');
