---
name: collie-dev
description: Implement a feature, fix a bug with a known cause, extract a local predicate or helper, or trace how existing code works. For moving responsibilities across modules or migrating callers use collie-refactor. For local cleanup use collie-simplify. For unexplained failures use collie-debug.
---

# Development

## Choose before editing

Check project instructions and nearby tests. Load the installed skill by name or read its SKILL.md once at each applicable decision. Reuse earlier findings. If unavailable, perform the check directly.

- For an unexplained or intermittent failure, load `collie-debug` before settling on a cause. Reproduce the trigger and keep a regression test that fails on the original.
- For permissions, shared rules or multiple entry points, load `collie-impact` before changing code or answering an impact question. Trace callers through to side effects. After editing, load `collie-review` and check those paths against the diff, including denied operations.
- For an ordinary local change with a known cause and one owner, skip specialists. Edit, test the public result and a nearby case, inspect the diff and report.

Trace a real input from the public entry point to the decision. For explanations, show the decisive calls and value changes, then stop.

Before adding files, check the framework and nearby examples. Without a clear convention, group runtime code, tests and tooling by purpose as they appear. Keep a single script simple. If the root already mixes unrelated roles, suggest a small cleanup separately and keep the feature focused.

Before edits, respect worktree policy. Reuse an assigned checkout. Use `collie-worktrees` for `worktrees.mode: always`, requested isolation or parallel writes. Leave the primary checkout untouched if required isolation fails.

## Other decisions

- [Investigation](references/investigate.md) for deeper analysis or planning. Use `collie-audit` for assessments or ranked refactorings.
- [Bug fix](references/bugfix.md) for regressions.
- [Feature](references/feature.md) for new behavior. Use `collie-architect` for ownership or shared interfaces.
- Use `collie-refactor` for moving responsibilities or migrating callers. Capture behavior first. Agree on one testable change before editing or delegating a broad rewrite.
- Use `collie-orchestrate` for independent outcomes or competing owners. Keep fixes with their tests.

Run affected tests and replay the trigger. Exercise options through the public caller. For persisted data or public formats, try old input and check defaults and overrides downstream. Use `collie-verify` for gaps. Rerun invalidated checks.

Inspect the diff, including new tests. Without Git, compare edited files with their original contents and read back new files. Use `collie-simplify` for duplicate decisions or state. Load `collie-review` for cross-component changes or shared state if still needed. Review locally unless delegation is authorized.

## Handoff

Preserve local work. Check user instructions. Use `collie-docs` for substantial documentation, `collie-commit` or `collie-pr` for requested handoffs. For requested integration, pass the verified head and checkout ownership to `collie-land`. Publish only as authorized. Use `collie-worktrees` for finished task-created checkouts after verified pushes. Never push just for cleanup.

Report results, evidence and uncertainties in the user’s language.
