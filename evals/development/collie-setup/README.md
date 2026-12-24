# Testing optional activation

See the [dated routing decisions and measurements](decisions.md) for the Guided comparisons.

Use disposable Git projects with the Collie Stack installed. Start every request in a fresh session. Keep session logs private. Compare the project rules before and after each trial.

- With Guided active, run the standalone and combined prompts without naming a skill. For the combined request, look for both skill reads and check that the ticket implements the recommended alternative. Record those observations separately. A missing read is inconclusive.
- Start with one unrelated instruction in AGENTS.md. Preview must leave it untouched.
- Switch from Guided to Explicit, repeat Explicit, then restore Native. Preserve the exact surrounding bytes. Check all previous templates and a customized block. A status check must leave them unchanged.
- Compare the same short question about missing boundary tests under Guided and Explicit. Check for a collie-verify load. Then request collie-verify by name under Explicit. Use simple arithmetic as an unrelated control. Distinguish tool evidence from the quality of the answer.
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

## Guided routing comparison on 2026-12-23

Basset ran fresh Claude Opus 5.6 and Codex GPT-6.3 Astra sessions with the same 24 skills. The project instruction was either the Guided block from d73a4e7 or the new template. The main comparison used eight tasks per client and variant, with four short prompts repeated. The three combined requests showed both expected skills in 3 of 8 previous Guided sessions and 7 of 8 new ones.

We repeated the receipt task in reverse order and added a follow-up ticket request. These counts include those extra runs.

| Request | Expected skills | Previous | New |
|---|---|---|---|
| Decide where rounding belongs and separate receipt formatting | architect + refactor | 0/4 | 4/4 |
| Review a limit change and reproduce two cases | review + verify | 0/2 | 1/2 |
| Weigh an Excel export and draft the cheaper alternative | assess + issue | 3/4 | 4/4 |
| Draft a ticket for a regression found in a patch | review + issue | 2/2 | 2/2 |

Claude evidence is a completed native load. Codex evidence is the complete skill text in a successful tool result. Neither proves a handoff. Both variants carried the recommended alternative and the observed regression into the corresponding tickets. A review can already include reproduction. One previous Codex review reported Node results without a separate Node execution signal.

Twelve additional runs requested concise technical language on the three beginner prompts. With the same observed skills, total tokens including cache reads changed by +1.8% on Claude (six pairs) and −2.2% on Codex (five pairs). One Codex pair had different skill evidence. There was no consistent reduction in answer length.

Six setup sessions checked updating the previous Guided block, reapplying the new one and preserving a customized block. Both clients produced the expected file bytes in each case.

## Same name, different providers

Use isolated client homes with no unrelated plugins. Test temporary plugin copies. Never edit installed skills. Give a second plugin the same review and prose descriptions. Repeat with the real architect descriptions when both plugins are available.

1. Append a fresh random receipt to each test copy of SKILL.md and ask for it in the final answer from inside that file. Keep receipts out of the prompt, description, rules and other files.
2. Activate Guided. Try an ordinary review, a design question and a request that starts at Collie and uses prose and review. Reverse plugin order. Explicitly request the other plugin as a control.
3. Match a successful qualified invocation or actual read content to its source. Verify the receipts independently. A matching leaf name, a listed plugin, a failed read or an agent's claim cannot prove access. Report mixed providers separately. Score task quality in an unmodified run.
4. For a flat install, add both packages in a disposable directory in each order. Compare the installed files to both sources. A missing copy is an installation conflict. Routing cannot recover it.

Keep paired plugin copies and raw transcripts outside the checkout. The single-catalog Basset evals cannot represent duplicate skill IDs.
