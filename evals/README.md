# Reading Collie evaluations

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
