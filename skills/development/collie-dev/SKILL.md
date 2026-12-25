---
name: collie-dev
description: Build a new project from an empty folder, implement a feature, fix a bug with a known cause, extract a local predicate or helper, or trace how existing code works. For moving responsibilities across modules or migrating callers use collie-refactor. For local cleanup use collie-simplify. For unexplained failures use collie-debug.
---

# Development

## Choose before editing

Read project rules first. Load a specialist once for an unresolved decision. Reuse earlier findings. If unavailable, perform the check directly.

Before implementing a change that saves a choice against a record, links records, compares versions or pairs replies with requests, load `collie-verify` once. This also applies to the first write flow in a new app. Identify the key and an unaffected neighbor. Skip this for display-only changes and simple lookups.

For a new page, visual hierarchy, reusable UI styles or navigation changes, load `collie-frontend` before editing the interface. Skip it for copy-only changes.

In an empty project, start with one user action and its expected result. Check available tools, then build the shortest runnable path with a start command and a test. Keep test doubles separate from the actual integration. Use `collie-project-setup` only for requested setup or conventions.

- For an unexplained or intermittent failure, load `collie-debug` before settling on a cause. Reproduce the trigger and keep a regression test that fails on the original.
- For permissions, shared rules or multiple entry points, load `collie-impact` before changing code or answering an impact question. Trace callers through to side effects. After editing, load `collie-review` and check those paths against the diff, including denied operations.
- For an ordinary local change with a known cause and one owner, skip specialists. Edit, test the public result and a nearby case, inspect the diff and report.

Trace a real input from the public entry point to the decision. For explanations, show the decisive calls and value changes, then stop.

In existing code, follow nearby examples and tests. Without a clear convention, group runtime code, tests and tooling by purpose as they appear. Keep a single script simple. If the root already mixes unrelated roles, suggest a small cleanup separately and keep the feature focused.

Before edits, respect worktree policy. Reuse an assigned checkout. Use `collie-worktrees` for `worktrees.mode: always`, requested isolation or parallel writes. Leave the primary checkout untouched if required isolation fails.

## Other decisions

- [Investigation](references/investigate.md) for deeper analysis or planning. Use `collie-audit` for assessments or ranked refactorings.
- [Bug fix](references/bugfix.md) for regressions.
- [Feature](references/feature.md) for new behavior. Use `collie-architect` for ownership or shared interfaces.
- Use `collie-refactor` for moving responsibilities or migrating callers. Capture behavior first. Agree on one testable change before editing or delegating a broad rewrite.
- Use `collie-orchestrate` for independent outcomes. Use `collie-compare` to evaluate competing implementations. Keep fixes with their tests.

Run affected tests and replay the trigger. Exercise options through the public caller. For persisted data or public formats, try old input and check defaults and overrides downstream. Run the wrong-match case through the public interface when applicable. Load `collie-verify` if tests cover only a substitute. Rerun invalidated checks.

Inspect the diff, including new tests. Without Git, compare edited files with their original contents and read back new files. Use `collie-simplify` for duplicate decisions or state. Load `collie-review` for cross-component changes or shared state if still needed. Review locally unless delegation is authorized.

## Handoff

Preserve local work. Check user instructions. Use `collie-docs` for substantial documentation, `collie-commit` or `collie-pr` for requested handoffs. For requested integration, pass the verified head and checkout ownership to `collie-land`. Publish only as authorized. Use `collie-worktrees` for finished task-created checkouts after verified pushes. Never push just for cleanup.

Report results, evidence and uncertainties in the user’s language.
