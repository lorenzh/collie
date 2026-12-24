---
name: collie-setup
description: Preview, check or change how Collie starts in a project. Use for automatic activation, switching between Native, Guided and Explicit, or removing a Collie rule from AGENTS.md or CLAUDE.md.
---

# Set up Collie for one project

Answer briefly in the user's language. Explain that shared project rules affect teammates. Installation alone leaves project files untouched.

## Choose a mode

- **Native** leaves selection to the client. Remove the managed block. The client can still choose skills automatically.
- **Guided** answers simple questions directly and matches skills to distinct outcomes. Use this for a request to enable automatic activation. It can cost extra time and tokens.
- **Explicit** asks the agent to wait for a direct request. Use this for “only when I ask”. This is an instruction, not a client lock.

For “remove the rule” or “undo setup”, use Native. For ambiguous requests to disable automatic use, explain the difference between Native and Explicit and ask which they want. For a general setup question, recommend Guided and offer the other choices. Preview, status and advice never write files. When the user has chosen, state the target and effect and proceed.

## Find the effective rule

Identify the project root and client. For Codex or Grok inspect AGENTS.md. For Claude Code inspect CLAUDE.md and imported instructions. Keep Claude-only changes in CLAUDE.md. For shared setup with an existing `@AGENTS.md` import, manage AGENTS.md once. Otherwise cover only the requested clients. Check overrides, imports and manual rules before editing. If an imported or conflicting rule would require changing another scope, explain and ask. Stay inside the project.

For Guided, verify collie, collie-help and collie-prose come from the same Collie installation. Check plugin IDs and any project skills or lockfile entries for conflicting names. An unrelated plugin with a different namespace can coexist. For two Collie installs or an overwritten skill, identify the sources and warn before enabling. Ask which to keep if unclear. Never uninstall or overwrite a skill as part of setup. Removal of the managed rule needs no installation.

## Apply one block

Append the selected block verbatim on the next line without a blank separator. Create a file only for a new rule. On a switch replace an exact managed block in place. For Native remove the exact block including its closing line ending. Leave an equivalent rule alone. Preserve imports, surrounding text, spacing and line endings.

Only these two templates and the [previous templates](references/legacy.md) are managed. Compare the entire block. For edited text, incomplete markers or multiple blocks, leave the file untouched and ask before changing it. Never silently remove manual instructions or migrate a previous template during a status check.

### Guided

```markdown
<!-- collie-setup:start -->
Honor explicit plugin choices. For Collie tasks, including follow-up skills, use registered names from one Collie installation (plugin: collie:collie-review, collie:collie-prose, standalone: collie-review, collie-prose) or verified SKILL.md paths. Use only collie- prefixed specialists. Skip legacy short names and other providers. If the source is unclear, ask. Use collie for first projects or unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For other software work, read the matching installed Collie skill for each distinct outcome, even in a short request. When the request supplies all the facts, load only that skill and answer without exploring the workspace. Reuse each result in the next step. Skip routine substeps and unrelated skills.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

### Explicit

```markdown
<!-- collie-setup:start -->
Use Collie or its skills only when the user explicitly asks for Collie or names a Collie skill. Then follow that skill's instructions, including any required helpers. Otherwise answer without Collie.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

Read back the effective rules. Report the mode, file, remaining manual rules and any conflicts. Distinguish configuration from observed behavior. Suggest a fresh session with an unnamed task and an unrelated question. Only claim a load with evidence, including collie-prose when collie or collie-help starts. Never start paid sessions just for setup.

## Optional Codex advice

If asked about missed matches, explain that Codex CLI can omit descriptions. In versions supporting it, users can set `omit_skill_descriptions = false` under `[features]` in `~/.codex/config.toml` and restart Codex. This affects other projects and adds context. Keep it separate from project setup. Never change global settings, trust or permissions.
