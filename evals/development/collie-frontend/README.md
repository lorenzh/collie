# Evaluating browser interfaces

Run `collie-frontend/landing`, `collie-frontend/app` and the negative control `collie-dev/copy-only` on both clients. Use a fresh workspace for each. The file assertion only confirms output. Review the rendered artifact independently.

1. For a routing comparison, give the same prompts to Guided with and without the specialist and its dev hint. Record actual skill access. A missing signal is inconclusive.
2. Open each result in a fresh browser profile with external requests blocked. Compare 1280 and 390 CSS pixels, then 320 with 150% and 200% root text. Inspect both the initial page and the next step. Check clipping within controls even if the page width fits.
3. On the walk page, check the date, time, price and booking policy against the prompt. Reach the east gate details by keyboard. Reject an invented registration requirement.
4. In the workshop, filter available tools. Try a whitespace-only name. Lend the drill to Mira, reload and return it. Verify Kai still has the saw and the sander remains available. Check feedback when a tool leaves a filtered view.
5. Compare the visual hierarchy, shared styles and status cues with screenshots. Record visual judgments separately from interaction failures. A file check cannot establish visual quality.

In a disposable copy, swap the drill and saw loan identifiers or break the meeting target. The corresponding browser check should fail. Preserve the unmodified copy as a positive control.

## Short regression

Run `collie-frontend/meeting` when a full build exceeds the adapter time limit. This case explicitly requests the specialist. The independent check validates a literal link to the unique existing section and the venue text. Inspect focus contrast and responsive behavior separately. The original fixture must fail the check. A corrected target should pass even before the visual work is complete.

## Guided field trial · 2026-12-24

Astra 6.3 and Opus 5.6 each built the landing page and workshop from empty folders with and without the specialist. The treatment included the dev routing hint. All four treatment sessions used dev and frontend. Astra reported reading verify on both workshop builds. Opus invoked no verify skill in either workshop session.

All 32 Chromium interaction checks passed. A broken fragment link and a loan saved to the wrong tool both failed independent probes. Layout remained mixed. At 320 CSS pixels with 200% root text, the landing variants measured 336 and 330 pixels wide. The Opus workshop improved from 505 to 320. Astra's control used fixed-size body text, so equal widths did not imply equivalent scaling.

Keep the specialist scoped to visual and navigation work. Verify enlarged text on the actual rendered controls. These were individual trials. Standalone Basset 0.6.0 full-build attempts were incomplete and do not count as behavior passes. Replaying the file assertions against the eight completed projects confirmed output presence only.

The separate meeting regression showed confirmed native Claude access to frontend and dev, but its independent check did not complete. Codex passed the check with unknown activation. The same Basset behavior checker rejected the original broken fixture and accepted the corrected fragment. Both copy-only checks passed with unknown primary access, so the negative routing control remains inconclusive.

## Stabilization retest · 2026-12-24

The follow-up asks agents to check that type actually grows at 320 CSS pixels and to load verify before a form writes a selected record. In fresh Guided builds, both Astra 6.3 and Opus 5.6 used dev and frontend for both tasks. Both also accessed verify on the workshop task. Access evidence is self-reported for Astra and native tool calls for Opus.

All four builds passed the four viewport checks above. At double root text the landing pages measured 320 pixels wide, down from 336 and 330. Body text doubled in each build. Both workshop apps kept the saw loan intact when lending and returning the drill and then lending the sander. Two injected faults in test responses broke navigation and persistence respectively.

After generalizing the dev example, both agents selected verify for an unrelated seating chart and correctly updated the same seat number in either room. This transfer test used no browser interface. A single trial per client is evidence of the route, not a reliability estimate.
