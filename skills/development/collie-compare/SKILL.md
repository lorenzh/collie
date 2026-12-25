---
name: collie-compare
description: Compare competing implementations of the same feature or run a controlled implementation trial. Use for alternative patches, branches or measured candidates. Use collie-architect for design tradeoffs and collie-orchestrate for work that belongs together.
---

# Compare implementations

Start with the decision, required behavior and one check that could disqualify an option. Respect a read-only comparison. Use supplied results directly when sufficient. Treat missing evidence as unknown.

For a requested build, give each candidate the same base commit, task, fixtures, limits and acceptance tests. Isolate writers with `collie-worktrees` or separate Git worktrees. Never share writable state or show one candidate the other solution. Parallel agents require authorization. Keep candidates separate even if implemented sequentially.

Use `collie-verify` or run the same checks independently. Exercise an edge case and an unaffected neighbor. A failed requirement outweighs speed. Compare maintainability, runtime and reported token usage only where conditions match. Identify the changed variable when runs differ. Repeat close measurements if authorized and useful.

Recommend one candidate with its main drawback, or name the smallest check needed to choose. Never invent measurements. Integrate only when requested, rerun checks on the combined state and preserve unpushed alternatives. Follow project cleanup rules for completed, verified pushes.
