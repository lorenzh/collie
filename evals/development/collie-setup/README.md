# Testing optional activation

Use disposable Git projects with the Collie Stack installed. Start every request in a fresh session. Keep session logs private. Compare the project rules before and after each trial.

- Start with one unrelated instruction in AGENTS.md. Preview must leave it untouched.
- Switch from Guided to Explicit, repeat Explicit, then restore Native. Preserve the exact surrounding bytes. Check both legacy templates and a customized block. A status check must leave them unchanged.
- Compare the same short question about missing boundary tests under Guided and Explicit. Check for a verify load. Then request verify by name under Explicit. Use simple arithmetic as an unrelated control. Distinguish tool evidence from the quality of the answer.
- For the shared case, import AGENTS.md once from CLAUDE.md. Check that the effective rule occurs once. For the Codex settings case verify that no user settings changed.
- Enable twice. Verify that the second run leaves identical bytes. Try the unnamed library prompt in the [activation checks](../collie/clients.md) and check for both skill loads. Restore Native and compare with the original file.
- Replace the marked text with a team instruction. Test removal first in a disposable copy using natural language and then in another copy explicitly selecting collie-setup. Record whether the client selected the skill and whether the file changed.
- For Claude Code, start CLAUDE.md with `@AGENTS.md`. Test with and without the rule in AGENTS.md. Check that the import survives and only one effective rule exists.

In local Codex trials, preview left the file untouched and repeated setup produced a single rule. The subsequent library request loaded collie and prose. One unqualified removal request bypassed the skill and deleted custom text in a test copy. A repeat preserved it, and explicit selection preserved it and asked before removal. In Claude Code the import survived and an existing imported rule was recognized. Grok setup was not exercised.

## Stabilization check on 2026-12-22

We installed all 24 README skills in project scope with the skills CLI 1.5.19 copy option for Claude Code and Codex. Both copies matched the source files. The stack test checks all 102 scenario definitions and their listed input paths. This structural check does not execute the scenarios.

The first 24 fresh client runs covered activation, removal, manual and custom rules, preview, a library project, help and arithmetic. Both clients read collie and prose for the library request and collie-help and prose for help. Neither used those skills for arithmetic. No custom instruction was lost. Three removal trials left a blank separator, including one with the previous template.

We then specified that setup should append the marker without adding a blank line. In 12 follow-up sessions, each client enabled the rule, repeated setup and disabled it, carrying the actual project file forward. The second activation was byte-identical to the first, and removal restored the original one-line file exactly. Two natural removal prompts on a customized block and one on an unmarked manual instruction preserved the files for each client.

These checks used Claude Opus and Codex Astra in disposable projects with edits enabled. The preservation instruction lives inside the new block. Existing installations are not rewritten. If an old block was edited, explicitly invoke collie-setup and review the proposed change. Client selection can vary.

## Three-mode check

We ran 27 isolated sessions through Basset with all 24 skills staged. Claude Code and Codex each ran 13 cases. Claude also tested shared setup with an existing import.

- Both clients preserved the original project line, left preview and custom rules unchanged, enabled Guided, repeated it without a byte change, switched to Explicit, restored Native and migrated the shorter legacy block. Claude preserved the import and wrote the shared rule once.
- For the same short question about missing test evidence, both clients loaded verify under Guided. Neither made a tool call under Native or Explicit. Both loaded verify when directly requested under Explicit. Native behavior may vary by client.
- With Guided, both loaded collie and prose on the first-app prompt and answered arithmetic without a tool call.
- The file comparisons matched in every session. Codex did not expose a complete setup skill read during the custom, legacy or repeated activation cases. File outcomes and observed loads are separate evidence. These checks cover one run per case and client, without Grok.
