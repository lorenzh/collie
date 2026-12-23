# Collie

Your development companion for Claude Code, Codex and other coding agents. Describe a problem in your own words. Collie helps you decide what to build, make a focused change and check the result.

## Install

Choose one method per client to avoid duplicate skills. Start a new session after installation.

### Skills CLI

```sh
npx skills add lorenzh/collie --skill '*'
```

Choose the target agent when prompted. Add `-g` to install for all your projects. Use `npx skills update` to update installed skills.

### Claude Code

Run these commands inside Claude Code.

```text
/plugin marketplace add lorenzh/collie
/plugin install collie@lorenzh-collie
```

### Codex

Run in your terminal.

```sh
codex plugin marketplace add lorenzh/collie
codex plugin add collie@lorenzh-collie
```

Migrating from [lorenzh/skills](https://github.com/lorenzh/skills)? Update the old plugin first once the split is merged. Remove only duplicate individual installations. Keep your project rules. The optional multi-agent, terminal and CI helpers still live in the companion collection.

## Collie Stack

Start with [collie](skills/development/collie/SKILL.md) and describe what you want in your own words. For help getting started, ask [collie-help](skills/development/collie-help/SKILL.md). You can also use any specialist directly.

Once selected, Collie asks the agent to load `prose` once per conversation when available. It explains the result in everyday language and gives the main benefit and drawback when a decision matters. Ask for technical details whenever you want them.

> Collie, when I put two €4 items in my basket, the total still says €4. Please fix it.

> Collie-help, how can I ask for a check without changing any code?

### Preparing a repository

Ask [project-setup](skills/development/project-setup/SKILL.md) to check whether an agent can make and test a first change. Ask for a readiness check to leave files untouched or request setup to fill gaps in the project guidelines.

### Isolating work

[worktrees](skills/development/worktrees/SKILL.md) replaces `creating-worktrees`. Ask `project-setup` to record one policy in the project rules.

- `worktrees.mode: parallel` (default) gives concurrent writers and competing implementations separate checkouts. Solo work can stay in place.
- `worktrees.mode: always` keeps the primary checkout untouched even for small edits. Each new checkout may need a dependency install.

Read-only checks need no new worktree. Once work is complete and its push is verified, Collie removes its own clean temporary checkout. It keeps branches and reports any checkout left for safety.

<a id="starting-collie-automatically"></a>

### Choosing how Collie starts

After installation, ask [collie-setup](skills/development/collie-setup/SKILL.md) for a preview in your project. Shared instructions affect teammates.

| Mode | When to use it |
| --- | --- |
| Native | Let the client choose. This is the initial state and removes the managed rule when switching back. |
| Guided | Answers simple questions directly and combines skills for distinct outcomes. Extra reads can increase time and token use. |
| Explicit | Ask the agent to wait until you name Collie or a skill. This is a project instruction, not a guarantee of client behavior. |

See [how we evaluated Guided](evals/development/collie-setup/decisions.md) for the tradeoffs and measurements.

> Collie-setup, preview Guided for this project without editing anything.

> Collie-setup, switch this project to Explicit.

> Collie-setup, restore Native and keep my own instructions.

Use `AGENTS.md` for Codex or Grok and `CLAUDE.md` for Claude Code. If Claude imports AGENTS.md, a shared rule belongs in AGENTS.md once. For manual setup choose one block. To switch, replace your existing block. Keep custom instructions outside it.

**Guided**

```text
<!-- collie-setup:start -->
Honor named skills. Use collie for first projects or unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For other software work, read the matching installed Collie skill for each distinct outcome, even in a short request. When the request supplies all the facts, load only that skill and answer without exploring the workspace. Reuse each result in the next step. Skip routine substeps and unrelated skills.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

**Explicit**

```text
<!-- collie-setup:start -->
Use Collie or its skills only when the user explicitly asks for Collie or names a Collie skill. Then follow that skill's instructions, including any required helpers. Otherwise answer without Collie.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

If Codex misses short requests, [Codex CLI settings](https://developers.openai.com/codex/skills/) can include skill descriptions in its initial context. Set `omit_skill_descriptions = false` under `[features]` in `~/.codex/config.toml` and restart Codex. This optional setting affects all projects and consumes extra context. Collie leaves it unchanged.

If your team wants the development workflow on every source change, use this manual rule instead of Explicit. It adds context even for small fixes. Keep it outside the managed Collie block so you can change or remove it independently.

```text
For requests to change source code, read the installed dev skill before editing. Skip this step for explanations, reviews and documentation.
```

See the [Claude and Codex benchmark](evals/development/collie/benchmark/README.md) for activation, cost in tokens and task results.

See the [client activation checks](evals/development/collie/clients.md) for what was observed in Claude Code, Codex and Grok.

## Product decisions and issues

Use [assess](skills/product/assess/SKILL.md) when deciding whether an idea is worth building. For example, “Would a scheduled PDF export save enough work to justify maintaining it?” Use [issue](skills/product/issue/SKILL.md) to turn a rough request into a draft or file it when asked. For example, “Draft an issue for the missing weekly totals and flag any open questions.”

Use [triage](skills/product/triage/SKILL.md) to check existing issues against current behavior, prioritize remaining work and flag milestone conflicts. Use [roadmap](skills/product/roadmap/SKILL.md) to sequence work according to the project’s delivery strategy. Without a known strategy it returns an ordered queue.

`issue` replaces `filing-issues`, `triage` replaces `triaging-issues` and `roadmap` replaces `planning-milestones`.

## Writing for users and reviewers

Use `prose` to tighten an existing draft and `docs` to explain a task with a tested example. Use `commit` for one local change and `pr` for the whole branch. Asking for a draft leaves Git and GitHub unchanged.

> Draft a PR that explains what went wrong, what the patch fixes and which checks are still pending.

## Shipping

Use [ship](skills/shipping/ship/SKILL.md) to deliver a specific change or verify what reached users. It follows the project’s release rules and replaces `cutting-releases`. For example, “Check whether the latest deployment serves the approved build and the new report works.”

## Development stack

If you installed individual skills, replace `reviewing-changes` with `review` and `reproducing-bugs` with `debug`. Ask for a formal merge verdict to include CI and acceptance criteria. Ask for live terminal reproduction to check a reported CLI or TUI symptom.

Start with `dev` for a code change. For work with several independent outcomes, `orchestrate` replaces `orchestrating-agents`. It keeps related changes in one session and delegates selectively. Use `architect` to decide how to structure it and `impact` to trace affected callers. Use `audit` to prioritize small improvements and check existing security controls. Use `refactor` to move responsibilities without changing behavior. Use `simplify` to remove complexity from existing code. Use `review` to find defects in a diff. Choose `debug` to investigate a failure or `verify` to check a claim about an existing implementation. [Install the development collection](skills/development/README.md) separately or use the full plugin.

## Skills

| Category | Skill | What it does |
|---|---|---|
| product | [assess](skills/product/assess/SKILL.md) | Weighs user benefit, implementation effort and upkeep against smaller alternatives. |
| product | [issue](skills/product/issue/SKILL.md) | Turns ideas and bug reports into testable drafts, checks for duplicates and files tickets on request. |
| product | [triage](skills/product/triage/SKILL.md) | Checks existing issues against the code, identifies remaining work and recommends priorities. |
| product | [roadmap](skills/product/roadmap/SKILL.md) | Sequences work for continuous deployment, manual promotion, versioned releases, release trains, milestones or hybrid workflows. |
| development | [collie](skills/development/collie/SKILL.md) | Takes a plain-language goal and chooses the next useful step. |
| development | [collie-help](skills/development/collie-help/SKILL.md) | Helps beginners ask for work and find the right skill. |
| development | [collie-setup](skills/development/collie-setup/SKILL.md) | Previews, checks or switches between Native, Guided and Explicit. |
| development | [project-setup](skills/development/project-setup/SKILL.md) | Checks agent readiness and prepares project-specific development guidelines. |
| development | [docs](skills/development/docs/SKILL.md) | Writes and checks guides, READMEs and reference material against actual behavior. |
| development | [prose](skills/development/prose/SKILL.md) | Rewrites wordy text while preserving meaning, limits and evidence. |
| development | [dev](skills/development/dev/SKILL.md) | Traces code, implements features, fixes bugs and refactors existing behavior. |
| development | [orchestrate](skills/development/orchestrate/SKILL.md) | Splits complex implementations into checkable outcomes and coordinates independent work when useful. |
| development | [worktrees](skills/development/worktrees/SKILL.md) | Isolates parallel changes and cleans up finished checkouts after verifying the push. |
| development | [architect](skills/development/architect/SKILL.md) | Compares designs and identifies who owns data and operations. |
| development | [impact](skills/development/impact/SKILL.md) | Traces a change to affected consumers and identifies focused checks. |
| development | [audit](skills/development/audit/SKILL.md) | Assesses code quality and defensive checks, then prioritizes focused refactorings. |
| development | [refactor](skills/development/refactor/SKILL.md) | Moves responsibilities and migrates callers while preserving observable behavior. |
| development | [simplify](skills/development/simplify/SKILL.md) | Removes unnecessary state and indirection while preserving behavior. |
| development | [review](skills/development/review/SKILL.md) | Checks a diff for regressions or prepares a formal merge verdict with CI evidence. |
| development | [debug](skills/development/debug/SKILL.md) | Reproduces failures, including live terminal reports, and tests competing explanations. |
| development | [verify](skills/development/verify/SKILL.md) | Checks user-visible behavior against a requirement and reports evidence gaps. |
| git | [commit](skills/git/commit/SKILL.md) | Drafts a message for the intended diff or creates a requested local commit. |
| shipping | [ship](skills/shipping/ship/SKILL.md) | Prepares, executes and verifies deployments and package releases. |
| github | [pr](skills/github/pr/SKILL.md) | Drafts a pull request or opens or updates one on request. |

## Requirements per skill

| Skill | Needs |
|---|---|
| assess | No required runtime. Use available project evidence. |
| issue | No tools required for drafts. Repository access for verification and an authorized tracker connection for filing. |
| triage | Repository and issue evidence. Authorized tracker access for changes. |
| roadmap | Backlog and available delivery rules. Authorized tracker access for changes. |
| collie-setup | Installed Collie skills and access to the project rules. |
| collie, collie-help | No required runtime. Use available skills and project tools. |
| docs | Access to the project and any tools needed to verify examples. |
| prose | No tools required for supplied text. |
| orchestrate | Works in one session. Parallel delegation needs an authorized agent runtime. |
| project-setup, dev, architect, impact, audit, refactor, simplify, review, debug, verify | The target project’s own tools. The bundled evaluation fixtures use Node.js 18+. |
| review (formal) | Git and the project’s CI tools such as gh or az. |
| debug (live terminal reports) | Git, tmux and Node.js 18+. GitHub operations use gh. |
| worktrees | Node.js 18+ and `git`. Uses the package managers the repo already uses. |
| commit | Git for local changes. A supplied patch is enough for a draft. |
| ship | Project-specific CI, deployment or registry access. |
| pr | Branch evidence for a draft. Authorized forge access for publication. |

## Development

Run `npm run validate` and `npm test` with Node 24. See [contributor instructions](AGENTS.md), [releases](RELEASING.md), [implementation benchmarks](evals/development/collie/benchmark/final/README.md) and [open design tasks](evals/development/collie/benchmark/open/README.md).

### Preview evaluation coverage

[Skill checks](https://github.com/lorenzh/collie/actions/workflows/checks.yml) uses the [Basset Action](https://github.com/lorenzh/basset-action) to plan Claude and Codex evaluations. Pull requests cover affected cases. Pushes to main and manual runs cover the full catalog. Download `skill-report` and open `plan.html` or inspect `plan.json`.

For Collie 0.2.0, upgrade local evaluations to Basset 0.4.0 or later for the new symlink safety check. See [evaluation instructions](evals/README.md) for fixture setup and skill access signals. Skill installation stays the same.

A plan can be empty for documentation changes. Planning uses no model credentials or quota. Only a live evaluation can show how an agent behaves.

## License

[MIT](LICENSE)
