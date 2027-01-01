---
name: collie-ship
description: Prepare, execute, resume or verify a deployment, package publication or release. Use for shipping a specific change, promoting a build, cutting a version or checking what reached users. Use collie-roadmap to decide which work goes next.
---

# Ship a change

Identify the requested component, candidate revision or immutable artifact, destination and intended user-visible result. For planning or verification alone, stay read-only.

Use `collie-land` for an authorized release PR merge after establishing release approval. Own the release gates and verify delivery after integration. Do not start a second merge.

## Trace the actual path

Read project rules, release docs, automation triggers and environment protections. Check live state for existing runs, tags, artifacts and deployments. Trace what each action triggers, including automatic publication. A milestone groups work and a green build proves only its checks. If the route is unknown or contradictory, finish safe checks and flag the missing decision before changing shared state.

## Establish readiness

Match the candidate against the requested scope. Check the project's requirements, including reviews, tests, documentation and compatibility. Treat risk-based checks, such as review of a permission change, as required gates and name any that are missing. Use the [release checklist](references/checklist.md) for multi-step releases and the [Changesets checks](references/changesets.md) for generated version PRs. Record evidence for each applicable gate. Missing, stale, failed or pending required checks block promotion. For a go or hold decision, answer for that revision only. Keep an older build as a recovery option, never a shortcut around pending checks.

Identify the previous working artifact and recovery path. Flag irreversible migrations or incompatible rollback before proceeding.

## Execute only the authorized steps

Respect explicit approval already given for the exact target and its consequences. A general request to ship does not authorize every merge, tag, publication or production change. Obtain missing authorization before acting. Recheck the candidate and gates immediately before each write. Stop on drift. Prefer conditional updates. Never bypass protections or duplicate an automatic action.

- **Continuous deployment** — verify the merged revision and follow its rollout.
- **Continuous delivery** — promote the tested artifact after the required approval. Verify its digest at the destination.
- **Versioned releases** — check package contents outside the checkout, tag target, registry channel, clean installation and any required branch synchronization.
- **Release trains** — honor cutoffs and verify the approved manifest. Hold ineligible work.
- **Hybrid** — treat deployment, feature exposure and publication as distinct actions with independent permissions.

## Verify the outcome

Match runs to the event, revision and target. For PR readiness use `collie-land` when available. Poll the exact run with a deadline. Recheck the revision and required jobs after completion. Report a pending, cancelled or superseded run separately from a verified success. Verify a representative user operation on the delivered version. On failure, halt dependent actions, inspect evidence and check for partial success before retrying. Recover only within authorization.

When a registry accepts a version but downloads lag, check metadata and the actual download separately. Retry reads within a deadline. Verify the digest and a clean install before resuming downstream jobs. Never republish an accepted version. Before cancelling a slow job, check for active uploads and partial releases. Reconcile remote state after any interruption.

Say what users can access now and what still needs approval in plain language. Give the observed result and destination. Distinguish built, deployed, enabled and published.
