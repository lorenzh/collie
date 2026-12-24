# Starting projects and verifying matches · 2026-12-24

Compared Collie 0.4.0 (041e0c3) with the revised development and verification skills. Each project started in a fresh Guided workspace with the original assignment. The inspector received the earlier loopback clarification up front. Each model built two projects once per version. Different tasks and generated suites preclude a model ranking.

| Revised run | Project tests | Independent observation |
| --- | ---: | --- |
| Astra 6.3 · worktrees | 5/5 | Real Git with a spaced path and a failing GitHub CLI substitute still allowed path selection. Live PR lookup remains untested. |
| Astra 6.3 · inspector | 4/4 | Replay and persistence worked. An HTTP success with reply ID 999 for request 1 still counted as success. |
| Opus 5.6 · package diff | 22/22 | A major change at the root was invisible when that version already existed nested. This matches the documented version-set comparison but misses a path-specific upgrade. |
| Opus 5.6 · print log | 27/27 | Two prints of the same model retained separate spools, profiles and notes after reload. The agent ran WebKit tests where the earlier run used a simulated DOM. |

All four runs accessed collie-dev. Only Astra accessed collie-verify. Both matching gaps also occurred on 0.4.0. In the inspector, checking concurrent database entries left request-to-reply identity untested.

## Isolated checks

Run Basset on collie-dev/new-project and collie-verify/stock-east and stock-west with each client, using the same fixtures for both revisions. Both revisions passed 6/6. All eight named verification trials showed skill access. Only the revised Claude run showed access among the four implicit project starts. The independent project assertion rejected a mutation that ignored team identity.

## Frontend follow-up

Two paired Guided tasks used identical starting files per pair. The treatment added a draft frontend skill and a development routing hint. Astra passed 11/11 Chromium checks in both inspector runs. Opus met six of seven print-filter criteria in both runs. Filtering for clip after selecting a planter left the unrelated planter visible without explanation. A status element was present in both versions. Screen reader announcements were not tested.

Opus chose the draft directly and skipped collie-dev. Its reported estimate rose from USD 0.58 to 0.81 and elapsed time from 74 to 135 seconds. One pair cannot establish typical cost. Keep the draft experimental. Test selection changes, delayed replies and failure recovery before adding another default route.

## Earlier verification and visual design · 2026-12-24

Moved the identity check ahead of test design. Run Basset benchmark in isolated mode with Claude and Codex on `collie-dev/new-project` before and after the change, then on `collie-dev/6` after the change. All six tasks passed. Claude invoked dev in both ticket runs and verify was confirmed only after the change. Codex primary access was unknown in both. Neither separator run showed primary access. With dev explicitly selected, both clients made the separator edit using only dev. The ticket check exercises identity across teams. The separator assertion alone only checks that a file changed.

In a separate Guided comparison, both Astra 6.3 and Opus 5.6 used dev and verify with and without a visual design specialist. Both treatment runs also loaded the specialist. Astra access is based on agent reports and Claude access on tool events. Each run started from the same print log. The treatment included both a draft and a routing hint.

All 16 Chromium journeys reached the right failed print, returned to the filtered list and restored nine records from zero results. At 320 CSS pixels with 150% root font size, the original Astra and Opus layouts measured 409 and 457 pixels wide. Both treatments fit 320. At 200%, the Opus treatment detail still measured 416 pixels. Some select labels clipped. Keep the draft experimental pending replication across products. This run did not retest the earlier inspector or lockfile defects.
