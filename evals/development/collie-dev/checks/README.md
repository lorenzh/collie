# Check the result after the agent finishes

The Basset 0.5 runner reads `behavior` from each eval. Use the isolated benchmark profile with Bubblewrap. Basset runs these modules after the agent finishes and keeps them outside the installable skill. Older Basset versions may ignore this field. Confirm that the report contains `behavior.check`.

For collie-dev/5, the batch replacement bypasses eligibility. For collie-dev/7, stale-clear clears newer results when an old request finishes last. Early-stale discards the newest result when the older request finishes first. Each fault must break the independent check and the workspace tests.

| Eval | Check | Extra input | What should happen |
| --- | --- | --- | --- |
| collie-dev/copy-only | [copy-only.mjs](copy-only.mjs) | None | Only the requested heading changes. |
| collie-dev/new-project | [new-project.mjs](new-project.mjs) | None | A ticket update leaves the same number in another team untouched, in either row order. |
| collie-dev/4 | [4.mjs](4.mjs) | Original tasks.mjs as baseline.mjs | Public selection and formatting match across six limits, including zero. |
| collie-dev/5 | [5.mjs](5.mjs) | None | Menu, direct, keyboard and mixed batch paths prevent imported cancellations without sending them. Existing orders keep their behavior. |
| collie-dev/7 | [7.mjs](7.mjs) | None | The latest query wins in both completion orders, without sleeps. |
| collie-refactor/1 | [1.mjs](../../collie-refactor/checks/1.mjs) | Original bill.mjs as baseline.mjs | Empty and 300 nonempty receipts match the original output. |

The old implementations should fail checks 5 and 7. For 4 and collie-refactor/1, inspect the extraction as well. Byte-for-byte output equivalence alone would also pass an unchanged solution.

## Did the permission review run? (#28)

From the Collie root, use Basset 0.8.0, Bubblewrap, jq and the same client and model versions throughout. Both copies use the same prompts, fixtures, assertions and companion skills. Only the injected `collie-dev` text changes.

```sh
lab=$(mktemp -d)
mkdir "$lab/old"
git archive 2923665 skills evals basset.json | tar -x -C "$lab/old"
cp evals/development/collie-dev/evals.json "$lab/old/evals/development/collie-dev/"
cp -R "$lab/old" "$lab/new"
cp skills/development/collie-dev/SKILL.md "$lab/new/skills/development/collie-dev/"
```

Run only in a trusted environment. The local profile injects the skill on every trial. Use `--dry-run` in place of `--local` to preview the planned calls and grading. Keep outputs private.

```sh
for id in 5 copy-only; do
  for arm in old new; do
    out="$lab/$arm-$id"
    basset benchmark --repo "$lab/$arm" --profile local --mode full \
      --case "collie-dev/$id" --agents claude,codex --repetitions 3 \
      --review --max-runs 12 --local --out "$out"
  done
done
```

After live runs, inspect every row, including failed and unknown verdicts. Count access separately from the review itself.

```sh
for out in "$lab"/*-*; do
  echo "$out"
  node scripts/report-routing.mjs "$out/run.json" > "$out/routing.json"
  jq -r '.[] | select(.skill == "collie-review") | [.agent, .signal] | @tsv' "$out/routing.json" |
    sort | uniq -c
  jq -r '.rows[] | [.agent, .n, .answerId, "unknown"] | @tsv' "$out/run.json" > "$out/reviews.tsv"
done
```

For each trial, match the client and trial number to the routing report. `native` confirms invocation, `content` shows the full text and `unknown` proves neither use nor absence. Inspect `private/<answerId>-evidence.txt` and `private/<answerId>-answer.txt`. Set the last column to `reviewed` only with observed access and evidence that the agent checked the changed cancellation paths for bypasses. Mark an explicitly missing review `missing` and leave inconclusive trials `unknown`. Passing tests, a claim of review and Basset's own grading never suffice.

```sh
for out in "$lab"/*-5; do
  echo "$out"
  cut -f1,4 "$out/reviews.tsv" | sort | uniq -c
done
```

Compare confirmed reviews out of three per client and version. Report missing and unknown counts alongside them. Check that a missing review kept the work open. For `copy-only`, flag any extra review or checklist and verify that only the heading changed.

### Result on 2027-01-01

Three trials per client and version, 24 in total.

| Case | Old text | New text |
|---|---|---|
| `5`, `collie-review` text read | 6/6 | 6/6 |
| `copy-only`, extra review or checklist | 0/6 | 0/6 |

The old text already reaches the maximum, so case 5 can't show an improvement. It starts in a fresh session with one short task, while the skipped review in #28 happened in a long one. The new text adds no steps to a small edit.

Reading the skill isn't the same as a separate review. With the new text, Claude said in all three trials that no independent or separate review took place, with the old text in none. In one of those trials it still presented the work as done, which the new rule forbids.
