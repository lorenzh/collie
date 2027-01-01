---
name: collie-verify
description: Check whether evidence demonstrates a specific acceptance criterion. Reproduce a claimed result, identify missing tests or establish from a record who or what caused an event. Check record identity across joins, version comparisons and request-response pairs when collie-dev needs evidence. Use collie-review to inspect a patch for defects or decide whether to merge it.
---

# Verify behavior

State the claim in terms of an input, an action, and a result a user or caller can observe. Keep verification-only tasks read-only with respect to the implementation. Use disposable data for checks that change state.

## Choose evidence that could disprove the claim

When acceptance criteria specify a command, input or observable result, check that exact case. If you can only exercise a substitute, report the gap.

For related data, name the key that ties input to output. Keep two plausible matches in the same fixture. Change only one and check both the intended effect and the untouched neighbor. For comparisons, keep the same value elsewhere and change it at the target location. For replies, vary the correlation key while keeping a plausible payload. Check that the wrong reply cannot count as success.

For a saved choice, reopen the view and check which record changed. Repeat with a different target to rule out a hardcoded selection.

For browser behavior, check available browsers and test tools first. Exercise the user action in a real browser when possible. A simulated DOM can check handlers but leaves layout, focus and browser persistence unproven.

For state transitions, test the event that should trigger the effect, a repeated update, and a nearby transition that should stay silent.

Identify the revision or artifact under test. If the reported checks pass but your reproduction fails, inspect the passing test and state which behavior it actually covers alongside the failed result. If you cannot inspect it, leave the discrepancy open. A green run on a different commit, a stale build, or a mock that supplies the expected result can leave the claim untested.

| Claim | Useful observation |
|---|---|
| A setting takes effect | Set it through the public caller. Compare omitted, explicitly enabled and explicitly disabled values where supported. A direct helper call can bypass the override. |
| A preference persists | Change it, restart with the same profile, and read it back. |
| A CLI rejects bad input | Check the exit status, diagnostic, and absence of partial output. |
| An API isolates users | With isolated test accounts, compare allowed and denied reads of the same fixture. |
| An action must end later | Restart before it is due. Fail the first attempt to end it. Deliver a late reply after a reported start failure. Rename, remove or replace the target. Check that the action ends without interrupting a new owner. Skip settings with no later effect. |
| A regression is fixed | Replay the original trigger on the affected surface and compare with the failing baseline when available. |

Run the affected project tests separately from diagnostic commands so their output and exit status remain visible. For a failure, compare the same check on the unchanged revision when possible. Distinguish a pre-existing failure, an expectation explicitly superseded by the request and a regression. Keep unexplained failures open.

For persisted data or public formats, use an older fixture or generate one with the previous version. Load it with the candidate and exercise a downstream operation. If defaults and overrides differ, change the default and check which values follow it and which stay fixed. If no old input is available, leave compatibility open.

Use a contrasting input or known failing version when a check might pass regardless of behavior. If a live action exceeds authorization, use an isolated substitute and state which part it cannot prove.

## Report what happened

When asked who or what caused an event, say what the record contains and what it lacks. Explain what it proves, rules out and leaves open. A valid session alone identifies no person. Report missing evidence instead of guessing. If the record names the actor, answer directly.

Open with a plain answer about what works, what fails or what remains unknown. Tie each material conclusion to the observed result and a reproducible check. If a prerequisite failed, identify it and leave dependent claims open. After edits, rerun checks whose evidence the changes invalidate.
