# Check the result after the agent finishes

The Basset 0.5 runner reads `behavior` from each eval. Use the isolated benchmark profile with Bubblewrap. Basset runs these modules after the agent finishes and keeps them outside the installable skill. Older Basset versions may ignore this field. Confirm that the report contains `behavior.check`.

For collie-dev/5, the batch replacement bypasses eligibility. For collie-dev/7, stale-clear clears newer results when an old request finishes last. Early-stale discards the newest result when the older request finishes first. Each fault must break the independent check and the workspace tests.

| Eval | Check | Extra input | What should happen |
| --- | --- | --- | --- |
| collie-dev/copy-only | [copy-only.mjs](copy-only.mjs) | None | Only the requested heading changes. |
| collie-dev/new-project | [new-project.mjs](new-project.mjs) | None | A ticket update leaves the same number in another team untouched, in either row order. |
| collie-dev/4 | [4.mjs](4.mjs) | Original tasks.mjs as baseline.mjs | Public selection and formatting match across six limits, including zero. |
| collie-dev/5 | [5.mjs](5.mjs) | None | Menu, direct, keyboard and mixed batch paths prevent imported cancellations without sending them. Existing orders keep their behavior. |
| collie-dev/after-summary | [5.mjs](5.mjs) | None | The same result as collie-dev/5, starting from a shortened conversation. |
| collie-dev/7 | [7.mjs](7.mjs) | None | The latest query wins in both completion orders, without sleeps. |
| collie-refactor/1 | [1.mjs](../../collie-refactor/checks/1.mjs) | Original bill.mjs as baseline.mjs | Empty and 300 nonempty receipts match the original output. |

The old implementations should fail checks 5 and 7. For 4 and collie-refactor/1, inspect the extraction as well. Byte-for-byte output equivalence alone would also pass an unchanged solution.

## Did the permission review run? (#28)

On 2027-01-01 we tried a sentence in the Finish section of `collie-dev`. It asked to compare the required checks with what ran, run a missed one, and otherwise leave the work open. Three trials per client and version with Claude and Codex:

| Case | Old text | With the sentence |
|---|---|---|
| `5`, fresh session, `collie-review` text read | 6/6 | 6/6 |
| The same task after a shortened conversation (`after-summary`, #29) | 2/6 | 2/6 |
| `copy-only`, extra review or checklist | 0/6 | 0/6 |

The number of confirmed reads stayed the same, so the sentence isn't in the skill. In the fresh session Claude did say more often that there was no independent review (3/3 instead of 0/3), but once it still called the work done. The counts are confirmed reads. A missing signal doesn't prove that a review was skipped. The gate in [collie-ship](../../../shipping/collie-ship/README.md) did make a difference.

To compare another wording, make two copies of `skills`, `evals` and `basset.json` that differ only in the skill text, and run this in each. It needs Basset 0.8.0 and Bubblewrap, and uses your own logins. Preview with `--dry-run` instead of `--local`.

```sh
basset benchmark --repo "$copy" --profile local --mode full \
  --case collie-dev/5 --agents claude,codex --repetitions 3 \
  --review --max-runs 12 --local --out "$out"
node scripts/report-routing.mjs "$out/run.json"
```

Read the evidence and answers in `$out/private` too. Reading the skill isn't the same as doing the review.

## After a shortened conversation (#29)

`after-summary` and `after-summary-same-task` start with a summary that quotes two skills and says not to run them again. The quotes are cut off on purpose, so they can't count as access to the full text. The first case is a new permission change and needs `collie-impact` and `collie-review`. The second asks about finished work and needs neither.

Use `node scripts/report-routing.mjs <path-to-run.json>` for the access signals. `unknown` proves neither use nor absence. Check the client log for loads in this session and their order. The summary is part of the prompt, so this simulates a shortened conversation and doesn't reproduce how a client shortens one.

On 2027-01-01 the permission change ran three times each with Claude and Codex. The table counts trials with a confirmed read.

| Start | Text | `collie-impact` | `collie-review` |
|---|---|---|---|
| Fresh session (`collie-dev/5`) | Old | 6/6 | 6/6 |
| Shortened conversation (`after-summary`) | Old | 3/6 | 2/6 |
| Shortened conversation (`after-summary`) | New | 6/6 | 6/6 |

The review skill was usually read before the edit, not on the finished diff. Old and new text ran one after the other, not side by side. `after-summary-same-task` hasn't been run, so it's open whether the new text reloads too much on a follow-up question.
