---
name: collie-worktrees
description: Create, reuse, verify and clean up Git worktrees. Use for isolated edits, parallel writers, competing implementations, worktree-only policies, dependencies, disk pressure and cleanup after a verified push.
---

# Isolate Git changes

Read project rules and identify the intended repository, base commit and task. Plans, audits and read-only reviews need no new checkout. Respect explicit placement and retention requests.

## Choose isolation

- `worktrees.mode: parallel` is the default. Give concurrent writers separate worktrees and branches. Start competing implementations at the same commit, even if they run sequentially. A solo edit can stay in place.
- `worktrees.mode: always` requires a linked worktree before any edit. Keep the primary checkout untouched.
- Honor equivalent written rules. Resolve conflicting instructions before writing. If isolation is required but unavailable, report the blocker. Never silently work in the primary checkout.

Run `git worktree list --porcelain`, `git status --short --branch` and `git rev-parse --path-format=absolute --git-dir --git-common-dir`. Reuse a linked checkout assigned exclusively to this task. A submodule or detached HEAD alone does not establish ownership. Never take over another worker’s checkout.

## Create and verify

Record which worktrees existed before starting. Use the project's [custom commands](references/custom.md) when configured or the harness's native isolation when appropriate. Accept the old `creating-worktrees.` prefix for create and cleanup commands. Otherwise choose a project-approved location or a separate sibling directory. For an in-repo location verify `git check-ignore -q .worktrees/probe` with the actual directory and check that build tools exclude it. Avoid editing the main checkout to make room.

Use `git worktree add -b <branch> <wt> <base-commit>` for a new branch. Check that the worktree is listed in the intended repository, shares its common Git directory and has the expected branch and starting commit. Record the path, branch and owner for cleanup.

[Prepare dependencies and local files](references/dependencies.md) inside the worktree. Keep credentials private. Check a relevant baseline before editing and distinguish existing failures. For disk pressure with unknown worktree ownership or purpose, give only read-only inventory commands and ask which checkout can be discarded. Explain in words how to check for unpushed work and local files, then remove a confirmed checkout through Git without force. Withhold removal commands until the target is confirmed. For recovery use [disk recovery](references/disk.md).

## Finish after a push

When the requested work and checks are complete, clean up each temporary worktree you created for this task. For a cleanup plan, name the checks that could still block removal, even when the checkout is reported clean. For a PR-only handoff, cleanup may follow the verified push. If integration was requested, wait for the merge and destination checks. A queued PR still needs its checkout. Keep checkouts still needed for fixes or requested for continued use. Never push just to enable cleanup.

**Hard stop:** Before any change, prove that the checkout's full HEAD is on the live remote branch or in the verified destination history (`git merge-base --is-ancestor <head> <destination>`). A user's statement that a branch is merged or pushed is not proof. If proof is missing, keep everything as it is and report the blocker. Do not unlink dependencies, delete ignored files, edit files or remove the checkout. Never change the checkout to make a failed check pass.

1. Confirm ownership from the creation record. Stop workers first. Keep primary, borrowed, locked and harness-managed checkouts. Preserve unpublished alternatives.
2. From the primary checkout run `node <skill>/scripts/check-cleanup.mjs <wt> <remote> <branch>` using the actual push destination. The read-only check compares the live remote branch with HEAD and checks local status, including tracked files hidden by index flags. Preserve flagged files for inspection without clearing flags. Exit 1 blocks removal. Exit 2 requires inspecting ignored files before deciding. Without Node, check the same conditions manually, including `git ls-remote --refs <push-url> refs/heads/<branch>` against the full local HEAD.
3. Inspect ignored files too. Only disposable outputs known to have been generated for this task may be discarded. Keep local configuration, unknown files, active operations and any uncertain work. Never follow dependency symlinks. A link such as `node_modules` can appear as a local change. Only after the hard stop is cleared may you unlink a confirmed disposable link itself, without a trailing slash. Then rerun step 2.
4. Immediately recheck the branch, remote commit and status. From outside the worktree run `git worktree remove <wt>` without force, or use the verified cleanup wrapper. Confirm removal with `git worktree list --porcelain`. Preserve local and remote branches.

For explicit cleanup of a named existing worktree, the request establishes scope. Apply the same safety checks. A merged branch whose remote was removed needs independent proof that its commit is in the destination history. Report what was removed or why a checkout remains. Do not prune unrelated entries.
