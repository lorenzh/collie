#!/usr/bin/env node
import { sum } from "./sum.mjs";
const [a, b] = process.argv.slice(2).map(Number);
console.log(sum(a, b));
