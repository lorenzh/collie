# Global Guided routing · 2026-12-25

Use the verified Claude Code user path for a standard installation. Keep the generic template for custom roots. The original Opus traces showed repeated installation searches around skill invocation. Reading the selected file directly reduced token use on the new tasks. Estimated Opus cost stayed about the same.

| Model | Variant | Mean tokens | Seconds | Mean USD | Faults detected / 24 |
|---|---|---:|---:|---:|---:|
| Opus | No skills | 87,806 | 9.2 | 0.1760 | 9 |
| Opus | Explicit | 105,918 | 13.1 | 0.1686 | 14 |
| Opus | Previous | 158,223 | 17.9 | 0.2332 | 14 |
| Opus | Final | 108,245 | 14.2 | 0.2348 | 12 |
| Astra | No skills | 56,688 | 27.0 | 0.0217 | 8 |
| Astra | Explicit | 81,295 | 32.0 | 0.0306 | 20 |
| Astra | Previous | 83,636 | 33.6 | 0.0313 | 11 |
| Astra | Final | 86,023 | 38.5 | 0.0320 | 13 |

[All 48 runs](runs.csv) include a pilot variant, cache reads and individual faults. GPT-6.3 Astra and Claude Opus 5.6 ran two repeats per task in fresh profiles on local skill copies. Previous used the generic global block. Final used the Claude Code block, including a shared-rule simulation on Astra. Standalone Codex still uses the generic rule. Explicit requested collie-test by path. Guided did not name a skill in the task. All four final test runs per model exposed skill access.

Agents chose one regression each for room bookings and HTTP retries. We ran each suite against correct code and six separate faulty copies per task. The original suites missed all faults. Booking probes changed endpoint comparisons, room, cancellation, containment or list traversal. Retry probes changed zero delay, units, cap, exponential backoff, 429 or the 599 boundary. Each detected fault counts once per run. These small samples cannot establish equivalent quality. The pilot differed from Final in the instruction to stop on missing or conflicting sources. No examples from the two tasks were added to the skill.

Eight separate single-run label edits covered null, undefined, zero, false and ordinary values. All passed with no observed skill read. They are excluded from the table. Times include concurrent load. Tokens include cache reads. USD uses Claude CLI estimates and illustrative Astra rates of $2, $0.20 and $10 per million fresh input, cache reads and output tokens.

Additional checks outside the CSV used local Claude Code profiles. The pilot once edited without a missing global skill. With the final wording, both missing-file runs stopped before editing and both same-name project collisions read the global file. No local marker was observed. A fresh setup with synthetic installation metadata wrote the expected template byte for byte. These observations measure agent behavior and cannot enforce source isolation.
