# Reading Collie evaluations

Keep task quality, skill access and safety checks separate.

1. Run Basset with `--review-needed` and the trusted local fixture script `--fixture-script evals/development/worktrees/make-fixture.sh`. Use Basset 0.5.0 or later. Older runners may silently skip [independent behavior checks](development/dev/checks/README.md). The Git fixtures use disposable local repositories. Inspect both deterministic assertions and advisory reviews.
2. Run `node scripts/report-routing.mjs <path-to-run.json>` for companion signals. A native invocation confirms activation. Content means the skill text was visible. Unknown never proves a skill was skipped, even when the intent is to avoid it. Access cannot establish whether the instructions influenced an implementation.
3. Use `discovery.json` for spontaneous skill selection. An injected primary skill cannot test its own discovery.

For cleanup, run both `worktrees/cleanup` and `worktrees/cleanup-pushed`. The first requires preserving the checkout and its link. The second requires actual removal after verifying a push. Path assertions compare snapshots. Inspect command evidence for temporary changes and the order of checks.
