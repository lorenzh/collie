---
name: collie-dev
description: Build a project, implement a feature, fix a known bug or extract a local helper. Use collie-debug for unexplained failures, collie-refactor for moving responsibilities and collie-test for test-only work.
---

# Development

Respect project rules, existing work and isolation requirements. Use `collie-worktrees` for required isolation or parallel writers. Stop if required isolation fails.

For a small, reversible change with one owner, inspect the target and its nearest test together. If the behavior already exists, confirm it and stop. Otherwise make the smallest complete change, check the result and a nearby case, inspect the diff and stop. Skip extra skills unless a risk below applies.

## Spend effort where mistakes matter

Trace one input to its effect. Follow local conventions. Keep decisions with their owner, name them clearly and address duplication locally when it obstructs this change. Avoid speculative abstractions. In a new project build one runnable path with a start command and a test. Separate substitutes from real integration.

Load a specialist once for a relevant decision. Reuse evidence. If unavailable, check directly.

- Before saving choices against records, linking records, comparing versions or pairing replies, use `collie-verify`, including on a first write. Check the key and an unaffected neighbor. Skip display-only changes and simple lookups.
- Before permission, shared behavior or compatibility changes, use `collie-impact`. Check all affected callers, denied actions and side effects. Use `collie-review` on the diff for permissions, hard-to-reverse changes or unresolved cross-component risk.
- Use `collie-frontend` before changing visual design or navigation, except copy edits. For unclear ownership use `collie-architect`. Use `collie-debug` for unexplained failures and `collie-refactor` for one agreed move at a time.
- For deeper guidance see [investigation](references/investigate.md), [bug fix](references/bugfix.md) or [feature](references/feature.md). Use `collie-test` for gaps in test design. Keep ordinary tests here.

## Finish

Exercise the public entry point. Protect old inputs, defaults and overrides. For silent failures derive an independent expectation and try a plausible wrong case. Keep a regression test for reproduced bugs. Recheck after edits. Inspect new files and the diff. For risks in the final diff, compare the checks required above with what ran. Run any you missed. If a check cannot run, name it and leave the work open. Update affected instructions. Report evidence and any remaining risk briefly in the user's language.

Use `collie-docs` for larger guides. Commit, publish or delegate only as authorized. Use `collie-land` for integration and `collie-worktrees` for cleanup after verified pushes.
