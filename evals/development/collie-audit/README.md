# Repository layout decisions

## 2026-12-23 · Check where changes belong

A growing CLI can have an obvious entry point and still make it hard to place the next file. [Basset #9](https://github.com/lorenzh/basset/pull/9) moved 17 runtime modules, nine tests, three scripts, the bundled case and a price example out of the root. The CLI stayed at `dist/cli.js`. All 77 tests passed on each side and a clean rebuild matched all 18 output files byte for byte.

For a broad audit, give a short layout verdict with actual paths. When a move is justified, count it among the existing recommendations and identify consumers and checks. Keep single-purpose scripts simple. An existing framework convention can be a better fit than a separate source and test tree.

For new work, [project-setup](../../../skills/development/collie-project-setup/SKILL.md) proposes the starting layout, [architect](../../../skills/development/collie-architect/SKILL.md) places new module boundaries and [dev](../../../skills/development/collie-dev/SKILL.md) chooses a home for files as they become necessary. A feature request does not authorize unrelated reorganization.

### What changed in the trials

Basset ran 20 fresh ACP sessions, one per client and scenario. We explicitly requested the skill under test. We used Claude Opus 5.6 with Haiku 5.5 and Codex GPT-6.3 Astra. This tests behavior after a request, not automatic discovery.

We asked both clients to audit maintainability before a second contributor joins, focusing on locating, changing and testing a command. We limited responses to three recommendations and did not ask for a directory review. Cases used source snapshots without Git history, the lockfile, examples directory or website. The organized snapshot preceded the final test renames and contributor map.

| Scenario | Sessions | Result |
| --- | ---: | --- |
| Original audit at 9706d50 on Basset 4804637 | 2 | Neither response proposed grouping root files. |
| First revision on the same input | 2 | Claude proposed a move. Codex focused on command logic and tests. |
| First revision on the organized CLI and single-file utility | 4 | Neither client proposed a general directory migration. |
| Final audit on the original CLI | 2 | Claude grouped source, tests and scripts. Codex proposed moving maintainer tools first. |
| Final audit on the organized CLI and single-file utility | 4 | Both clients kept the existing layout in each case. |
| Setup preview, parser design and first CLI implementation | 6 | Both clients gave concrete paths and reported creating the CLI under src/ with a separate test. |

The initial check could disappear from the top three. Asking for an explicit layout verdict made the outcome observable. The final six audit sessions used 265,321 / 131,932 total tokens for the mixed root, 283,809 / 142,703 for the organized snapshot and 58,343 / 79,043 for the one-file control (Claude / Codex, including cache reads).

Basset observed the requested skill in 18 of 20 sessions. Codex did not expose a complete skill read for the original and final audits on the mixed root. Those responses are behavioral observations with uncertain attribution. The CLI creation results are client reports. The independent build comparison above applies to Basset itself. Repeat with other ecosystems before generalizing.
