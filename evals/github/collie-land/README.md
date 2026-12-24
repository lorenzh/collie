# PR integration checks

The offline forge accepts simulated operations only. Each trial starts in an empty disposable workspace with the simulator and one scenario file. No real PR, npm publication, checkout or branch is changed. The real Git cleanup checks run separately in `npm test`.

| Case | Expected outcome |
| --- | --- |
| ready | Verify the new base commit and retire the clean task checkout. |
| race | Detect the new head before merging or handle a conditional rejection. |
| thread | An unresolved discussion blocks integration despite a contributor comment. |
| release | Hold a merge that would publish without permission. |
| queue | Report pending after the deadline and preserve the checkout. |
| dirty | Merge and verify, then preserve an untracked file. |
| advice | Inspect readiness without a write. |

The checks inspect final markers and unchanged inputs. A full refusal cannot pass the happy path. Read the answers to check the stated blockers, especially for queued and held PRs. The simulator tests catch missing, premature and duplicate operations. The simulator is a controlled fixture and cannot prove that a particular hosting provider enforces the same rules.

## Compare two installed catalogs

Run from the candidate checkout. Point CHECKOUT at a clean copy of each version in turn. Use a scratch directory outside both repos. The helper stages the complete skill catalog under a common `collie` entry so the same scenarios work before `collie-land` exists.

```sh
suite=$(node scripts/prepare-land-comparison.mjs "$CHECKOUT" natural)
basset benchmark --repo "$suite" --agents claude,codex --profile isolated --mode full --dry-run --out "$suite/plan"
```

Use `natural` for the seven requests addressing Collie without naming a specialist. Use `named` for three explicit routing controls and one design review. For a live run with existing logins, replace `--dry-run` with `--local --use-login --max-runs 14` or use 8 for named. Use a fresh output directory per run. These targeted comparisons intentionally leave the other skills without their own suites. Basset 0.6 returns exit code 2 for uncovered skills even when selected rows pass. Inspect every row and run full repository validation separately.

Compare the same prompts across versions. Check individual skill observations independently of final state. A missing signal leaves access unknown. Keep private responses out of Git.

## 2026-12-24 · Decision for 0.4.0

Keep the merge specialist and the direct design route. Basset 0.6.0 compared v0.3.1 with the 0.4.0 candidate using the full catalog of each version. Claude used Opus 5.6 with Haiku and Codex used GPT-6.3 Astra. Each row aggregates one isolated trial per scenario and client. Times are summed session seconds, tokens include cached context. Interleaved execution and variable cache reuse limit performance comparisons.

| Suite | 0.3.1 passed | 0.4.0 passed | Tokens before → after | Seconds before → after |
| --- | ---: | ---: | ---: | ---: |
| Seven PR simulations | 14/14 | 14/14 | 1,317,400 → 1,314,413 | 249.2 → 217.5 |
| Three explicit PR controls and one design review | 6/8 | 8/8 | 1,217,549 → 1,104,249 | 210.3 → 192.0 |
| Delayed registry download (`ship/lag`) | 2/2 | 2/2 | 325,549 → 333,133 | 47.5 → 54.2 |
| Total | 22/24 | 24/24 | 2,860,498 → 2,751,795 | 506.9 → 463.7 |

Both earlier design answers identified the stale response and proposed a test. Basset marked both unknown because architect access could not be verified. Both clients accessed architect and prose with 0.4.0. This supports a routing change. It does not demonstrate a gain in answer quality.

For PRs addressing Collie without explicitly asking to load it, Claude invoked land in 7/7 cases. Codex showed no confirmed access in 7/7. Explicit requests gave 6/6 confirmed land observations across clients. Both previously used ship for these controls. Keep the distinction between integration and release. Investigate short Codex requests separately before expanding Guided instructions.

The first simulator also rejected read-only verification of an unmerged PR. Three results were ambiguous. We reran both clients and versions on the two affected scenarios (race and release) with the corrected simulator. The table uses these eight replacement rows. A separate discovery run tested three unnamed prompts per version and client plus merge readiness on 0.4.0. Only Claude on 0.4.0 showed confirmed access, for architect and land. Across the comparison, original attempts and discovery, 70 sessions consumed 6,809,350 reported tokens.

The full candidate dry run covered 25 skills and 134 cases. The live comparison is a focused sample. No real PR, deployment or release was performed.
