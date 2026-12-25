---
name: collie-setup
description: Preview, check or change how Collie starts in a project. Use for automatic activation, switching between Native, Guided and Explicit, or removing a Collie rule from AGENTS.md or CLAUDE.md.
---

# Set up Collie for one project

Answer briefly in the user's language. Explain that shared project rules affect teammates. Installation alone leaves project files untouched.

## Choose a mode

- **Native** leaves selection to the client. Remove the managed block. The client can still choose skills automatically.
- **Guided** handles simple questions and clear, reversible local edits directly. It loads specialists for higher-risk work. Use this for a request to enable automatic activation. It can cost extra time and tokens.
- **Explicit** asks the agent to wait for a direct request. Use this for “only when I ask”. This is an instruction, not a client lock.

For “remove the rule” or “undo setup”, use Native. For ambiguous requests to disable automatic use, explain the difference between Native and Explicit and ask which they want. For a general setup question, recommend Guided and offer the other choices. Preview, status and advice never write files. When the user has chosen, state the target and effect and proceed.

## Find the effective rule

Identify the project root and client. For Codex or Grok inspect AGENTS.md. For Claude Code inspect CLAUDE.md and imported instructions. Keep Claude-only changes in CLAUDE.md. For shared setup with an existing `@AGENTS.md` import, manage AGENTS.md once. Otherwise cover only the requested clients. Check overrides, imports and manual rules before editing. If an imported or conflicting rule would require changing another scope, explain and ask. Stay inside the project.

For Guided, identify the provider before opening any candidate skill. Use the client registry, plugin ID, resolved paths and available lock metadata. Match collie, collie-help and collie-prose to one installation. In skills-lock.json compare every collie-* source with the entry skill, including symlink targets when relevant. Treat a different source at a matching path as a possible overwrite. Never trust a name alone.

Select Guided plugin for collie@lorenzh-collie, Guided project for a verified project install or Guided global for a user install. Respect an explicit choice. If several Collie sources remain plausible, provenance is unclear or files were overwritten, explain the conflict and ask before writing. A different plugin namespace can coexist. Never remove or reinstall anything. If clients sharing one rule use different sources, ask about separate scopes. Removal needs no installation.

For a Claude Code user install, select Guided global for Claude Code only after verifying the selected skills under `~/.claude/skills` and their source. Keep generic Guided global for custom roots or clients without Claude Code. When refreshing an existing rule, recheck its source first. Never assume a shared project uses your personal installation.

## Apply one block

Append the selected block verbatim on the next line without a blank separator. Create a file only for a new rule. On a switch replace an exact managed block in place. For Native remove the exact block including its closing line ending. Keep an exact current rule unchanged. On an authorized Guided refresh, replace an exact previous Guided rule with the selected template. Never store personal paths. Preserve imports, surrounding text, spacing and line endings.

Only these five templates and the [previous templates](references/legacy.md) are managed. Compare the entire block. For edited text, incomplete markers or multiple blocks, leave the file untouched and ask before changing it. Never silently remove manual instructions or migrate a previous template during a status check.

### Guided project

```markdown
<!-- collie-setup:start -->
Use only the project installation of lorenzh/collie for Collie tasks and follow-ups. Resolve skills from the same verified project root. Check source metadata before reading a matching name. If the source conflicts or is unclear, stop and ask. Never substitute plugin or global copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

### Guided plugin

```markdown
<!-- collie-setup:start -->
This project uses the Collie plugin from lorenzh-collie. Resolve every Collie skill and follow-up through the collie: namespace or its verified plugin directory. Never read project-local or other providers’ copies as a fallback. If the configured provider is missing or ambiguous, ask before loading.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

### Guided global

```markdown
<!-- collie-setup:start -->
Use only the global installation of lorenzh/collie for Collie tasks and follow-ups. Resolve skills from the same verified user skill root. If the source conflicts or is unclear, stop and ask before reading. Never substitute plugin or project copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

### Guided global for Claude Code

```markdown
<!-- collie-setup:start -->
Use only the global installation of lorenzh/collie for Collie tasks and follow-ups. In Claude Code, read ~/.claude/skills/<name>/SKILL.md directly from the user installation verified at setup. Other clients use their verified user skill root. Reuse that root without searching other installations. If the file is missing or the source is unclear or conflicting, stop the task and ask before any edits. Do not proceed without the skill. Never substitute plugin or project copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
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
