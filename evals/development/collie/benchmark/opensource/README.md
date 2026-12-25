# Existing projects and Guided routing · 2026-12-25

Keep direct handling for clear, reversible local edits. Both models still read collie-dev and collie-impact for both larger changes and collie-review for permissions. The larger tasks show no consistent quality advantage over working without skills.

## Small changes

Mean per run across three repetitions of two Commander requests per model and variant. The first request asked for an explanation already in the README. We allowed leaving it in place or editing the README. The second changed a hidden option's help text. Every formatter passed a separate visibility toggle probe and focused Jest run.

| Model | No skills | Initial Guided | Revised Guided | Reduction vs initial | Overhead vs no skills |
|---|---:|---:|---:|---:|---:|
| Astra | 60,509 | 87,100 | 69,635 | 20% | 15% |
| Opus | 77,186 | 151,798 | 84,807 | 44% | 10% |

Skill reads appeared in 12/12 initial Guided runs and 0/12 revised runs. Lack of evidence cannot exclude internal loading. Forcing collie-dev in eight additional runs gave little benefit from shortening the skill alone. Mean Astra tokens moved from 83,629 to 81,608 and Opus from 107,120 to 107,619.

## Existing projects

Each cell averages one run per project. All 24 submissions passed their upstream test suite and the independent checks below. Times include startup, retries and concurrent load.

| Variant | Astra tokens | Seconds | Opus tokens | Seconds |
|---|---:|---:|---:|---:|
| No skills | 173,748 | 100 | 334,975 | 126 |
| Collie 0.6 | 300,405 | 119 | 384,180 | 132 |
| Initial 0.7 | 256,381 | 110 | 397,625 | 145 |
| Revised 0.7 | 192,501 | 152 | 423,713 | 141 |
| pstack | 342,073 | 134 | 475,646 | 166 |
| Revised Guided | 256,585 | 129 | 509,266 | 192 |

- [Commander 11.1.0](https://github.com/tj/commander.js/tree/f1ae2db8e2da01d6efcbfd59cbf82202f864b0c1) — repeat parsing on a configured command, based on [upstream work](https://github.com/tj/commander.js/pull/2299). Fifteen checks covered defaults, argument state, option sources, retries and more.
- [AccessControl](https://github.com/onury/accesscontrol/tree/470b8b49a033d8ecc5a489bd0dcbfc4fe04a272a) — a proposed typed batch API. Thirteen checks covered permissions, filtering, context isolation, sync and async behavior, invalid requests and ordering. All builds passed.

Exploratory checks added after inspecting submissions covered six more Commander behaviors and a TypeScript consumer. A mutable Set retained the wrong state or failed in three Astra runs (initial 0.7, revised explicit 0.7 and pstack). Both Guided submissions passed. Repeat with unseen data types before drawing conclusions. A single run and passing probes cannot establish complete compatibility.

## Test design

We reused the Opus 0.7 final export CLI from [the previous experiment](../evolution/README.md). Its suite caught three of six faulty replacements for the composite key. Joining with a comma, concatenating fields and using the ID alone failed. Joining with a colon, pipe or NUL slipped through.

With an explicit identity prompt, both models caught 6/6 in every variant (no skills, initial collie-dev, revised collie-test). With an open choice of regression, Astra with collie-test caught 4/6 including the colon. The other five runs caught 3/6. These probes cannot score unrelated regression tests. All twelve suites passed on the unchanged implementation.

Separately, Basset 0.8 passed both collie-test cases on both clients, including four mutations per client. Claude exposed native access twice. Codex exposed content once and left identity access unknown. Automatic discovery for test design was a hit on Claude and unknown on Codex.

## Method

[80 runs](runs.csv) · [Task text](prompts.json). GPT-6.3 Astra and Claude Opus 5.6 ran in fresh local profiles with installed dependencies. Explicit runs requested the installed collie-dev or pstack 0.15.51 poteto-mode file first. Revised test-only runs requested collie-test. Guided used the global rule in AGENTS.md or CLAUDE.md without naming a skill in the task. The initial candidate was c609dce. The revised snapshot included the shorter developer skill and new test skill. Guided supplied the revised routing text separately. These runs measure local skill copies, not marketplace installation.

Tokens include input, cache reads and writes where reported, and output. USD estimates use Claude CLI totals and illustrative Astra rates of $2, $0.20 and $10 per million fresh input, cached input and output tokens. They are not subscription charges. Read evidence comes from skill headers in tool results or native invocation metadata. Empty cells mean unobserved. Repetitions share the same prompts and machine. Treat differences as directional.
