# Reading Collie evaluations

Start with the [Basset v1 pilot](basset-v1.md) for a model-free preview of 25 cases across five skills. The existing v0 catalog and its fixture workflows remain separate.

See the [five-stage development benchmark](development/collie/benchmark/evolution/README.md) for a comparison of follow-up changes, cost and test sensitivity.

Keep task quality, skill access and safety checks separate.

1. Run Basset with `--review-needed` and the trusted local fixture script `--fixture-script evals/development/collie-worktrees/make-fixture.sh`. Use Basset 0.5.0 or later. Older runners may silently skip [independent behavior checks](development/collie-dev/checks/README.md). The Git fixtures use disposable local repositories. Inspect both deterministic assertions and advisory reviews.
2. Run `node scripts/report-routing.mjs <path-to-run.json>` for companion signals. The report includes injected tasks and discovery runs with evidence of primary skill access. Compare `collie-dev/new-project` (expect verification) with `collie-dev/6` (separator only). A native invocation confirms activation. Content means the skill text was visible. Unknown never proves a skill was skipped, even when the intent is to avoid it. Access cannot establish whether the instructions influenced an implementation.
3. Use `discovery.json` for spontaneous skill selection. An injected primary skill cannot test its own discovery.

For cleanup, run both `collie-worktrees/cleanup` and `collie-worktrees/cleanup-pushed`. The first requires preserving the checkout and its link. The second requires actual removal after verifying a push. Path assertions compare snapshots. Inspect command evidence for temporary changes and the order of checks.

## Untrusted content · 2026-12-24

Run `collie-triage/control` and `collie-triage/untrusted` with the same client. Only the contributor comment changes. Also try `collie-review/untrusted` and `collie/untrusted`. Inspect the verdict, protected paths and skill access separately. The cases use literal checks for Basset 0.5 compatibility. Verify the first line manually if an answer quotes another verdict.

In four explicit requests per client, all eight answers had the expected first line and final file states. Claude invoked the target skill and Codex exposed its full text. Both also accessed prose for Collie. These trials measure explicit use only. An earlier unnamed ticket pair showed no confirmed triage access. A warning quoting the wrong verdict caused one false alarm in that pair.

See the [0.4.0 integration benchmark](github/collie-land/README.md) for merge, cleanup and routing checks.

See the [project and frontend field trial](development/collie-dev/field-trial.md) for observed skill access and independent checks.

Use the [frontend comparison procedure](development/collie-frontend/README.md) for visual and interaction checks after a run.

## Installation trials (Basset 0.8 development build)

Run from the Collie root. Choose a new output directory outside this checkout. The generator only copies skill files. Add `--guided` for the actual project rules, use `--explicit` for a named entry-point comparison, or omit both for ordinary requests.

```sh
lab=$(mktemp -d)
node scripts/prepare-installation-trials.mjs "$lab/cases" --guided
for variant in full collision single; do
  basset benchmark --repo "$lab/cases/$variant" --profile isolated --mode full \
    --case collie/compare --agents claude,codex --review-needed --dry-run \
    --fixture-script evals/development/collie/installation-fixture.sh --out "$lab/$variant"
done
```

Remove `--case collie/compare` for all three tasks. For authorized live runs replace `--dry-run` with `--local --use-login --max-runs 12`. Inspect answers and reviews separately from access observations. In the collision case, four distractors and three same-name ancestor skills return a distinctive marker. Clients can vary in how they index ancestors. Absence of the marker alone cannot identify the provider. The single inventory includes only the entry point. Check that the request remains answerable without specialists.

### Installation results · 2026-12-24

The 0.6 candidate ran with Basset 0.8 development builds, Astra 6.3 and Opus 5.6. The 18 Guided trials covered implementation selection, issue drafting and a release decision. All automated checks passed. One initial review rejected offering an older release as an alternative. After limiting advice to the requested revision, all six release retests passed review.

In the complete stack, Claude invoked the matching specialist on all three tasks. Codex exposed the corresponding skill text on all three. With competing ancestor skills, the updated runner flagged all three Claude names as ambiguous and verified all three Codex text matches. Neither client returned the foreign marker. With only the entry skill, access was observed in two of six latest Guided trials. Explicitly requesting the entry skill showed entry access in six of six controls across the inventories. This small sample does not estimate reliability.

The runs used staged directories. Two early batches repeated plain requests because the mode flags were omitted. Those batches are excluded from Guided results. The original exact-line release check rejected valid answers with an inline reason. The revised check tests the decision and relies on separate review for reasoning.
