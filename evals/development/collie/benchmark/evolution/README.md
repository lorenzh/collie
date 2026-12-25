# Five changes to one CLI · 2026-12-25

Engineering experiment for Collie 0.7.0. Compare within each client. Each cell represents one five-stage trajectory. A fresh session at every step received only the preceding code, tests and README, with no prior conversation. The skills condition explicitly requested collie-dev or poteto-mode and named its installed path. The no-skills arm received the same work without that instruction or any installed skills. This tests explicit use, not automatic activation.

| Model | Stack | Checks | Suite probes | Gross tokens | Cached reads | Seconds | USD estimate |
|---|---|---:|---:|---:|---:|---:|---:|
| Astra | Collie 0.6 | 71/71 | 7/8 | 584,021 | 526,698 | 312.5 | 0.285 |
| Astra | Collie 0.7 | 71/71 | 7/8 | 601,105 | 541,684 | 312.6 | 0.294 |
| Astra | pstack 0.15.51 | 71/71 | 7/8 | 712,159 | 620,497 | 317.5 | 0.376 |
| Astra | No skills | 71/71 | 7/8 | 391,820 | 351,107 | 264.9 | 0.210 |
| Opus | Collie 0.6 | 71/71 | 7/8 | 587,813 | 426,923 | 120.5 | 1.549 |
| Opus | Collie 0.7 | 71/71 | 7/8 | 592,390 | 430,605 | 125.9 | 1.564 |
| Opus | pstack 0.15.51 | 71/71 | 7/8 | 830,830 | 629,623 | 151.1 | 1.956 |
| Opus | No skills | 71/71 | 7/8 | 476,382 | 344,826 | 117.9 | 1.283 |

## Interpretation and limits

All eight implementations passed 71 checks each and their own suites at every stage. All eight suites detected seven out of eight deliberately faulty CLI responses. None challenged the delimiter collision. No skills used the least time and tokens on both clients.

Against 0.6, the candidate used 2.9% more gross tokens on Astra and 0.8% more on Opus. Both agents read impact when partner compatibility was introduced in 0.7. Neither did in 0.6. A change in routing alone does not demonstrate a quality improvement.

An additional exploratory probe exceeded JavaScript’s safe integer range. All Astra exports preserved exact totals. All Opus exports rejected the input or total without a partial result. The original task did not define overflow policy, so this is outside the score.

Independent black-box checks were cumulative. The five stages ran 3, 7, 11, 22 and 28 checks. Repeated checks track regressions. They are not independent statistical samples. We also ran each submitted suite independently.

The final suites received eight CLI output faults through a Node preload hook on spawnSync. A control made no change. Probes covered zero units, empty filters, CSV escaping, padded numeric text in totals, same ID in two teams, delimiter collisions in composite keys, discarded invalid rows and hidden invalid rows. A missed probe is a test gap, not a production defect.

One concrete follow-up for test design is to use distinct pairs that collapse to the same naive key, such as (x:y, z) and (x, y:z). Check both survive and an actual duplicate is removed.

The native clients ran inside disposable Bubblewrap environments with fresh profiles. The CLI comparison used installed skill files for Collie 0.6.0 (ca6df81), the local 0.7 development candidate and pstack 0.15.51. No delegation. The first pstack series lacked companion files and was discarded in full. Only the complete rerun with bundled docs, agents and Codex role settings is shown. Codex encountered nested sandbox setup retries. Times include retries, startup and concurrent load.

Gross tokens include input, cached reads and output. Claude cache writes are included once. Costs are scenario estimates, not invoices. Claude Code supplied its estimate. Astra uses the Basset example rates of $2 input, $0.20 cached input and $10 output per million. Compare within a model only. Excludes later offline checks, discarded runs and the separate Basset explanation evaluations.

This single project has a ceiling effect. It cannot establish a general quality ranking or beginner comprehension. Keep the candidate provisional. Before adding mandatory skill calls, try a change to an existing public API and a permission boundary.

[Per-stage results](stages.csv) · [Task prompts](prompts.json)

## Focused explanations

Basset 0.8.0 ran four cases in isolated sessions. We paired a read-only file check with an answer review by the other model. An earlier structural pass alone missed an answer about Python instead of the local JavaScript function. We clarified the fixture in the prompt. A review that rejected a correct example for using two titles also exposed an over-specific rubric.

The revised visual format puts the cause in one sentence and the example in a small diagram. Both agents passed two diagram trials each. The broader review including the concept, unknown source and expert cases passed 8/10. After a final wording change, both agents passed the two narrow follow-ups (4/4). These retries do not replace the earlier scores. A reviewer accepted a similar inference about an absent caller that it had previously rejected. Treat that judgment as uncertain.

The discovery probe observed both clients selecting collie-explain for a walkthrough. Selection in the feature and PR-copy controls remained unknown. Answer scores are separate from skill access. The expert retries had no confirmed load. Basset recorded Claude sessions with Opus and auxiliary Haiku usage, and Codex with Astra. These probes cannot establish comprehension by beginners. [Review outcomes](explain.csv)
