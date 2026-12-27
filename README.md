# Collie

**Build simply. Grow deliberately.** Collie helps people of every skill level build software they can understand, trust and evolve. [Engineering principles](PRINCIPLES.md) · [Roadmap](ROADMAP.md)

Describe a problem in your own words in Claude Code, Codex or another coding agent. Collie helps you decide what to build, make a focused change and check the result.

## Install

Prefer the Claude Code or Codex plugin. Choose one method per client. Start a new session after installation. If other packages use the same skill names, prefer the plugin. A project install can replace an existing skill at the same path. Installing both methods can leave an older copy active. Ask for a Collie setup check before switching.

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

### Skills CLI

```sh
npx skills add lorenzh/collie --skill '*'
```

Choose the target agent when prompted. Add `-g` to install for all your projects. Use `npx skills update` to update installed skills.

Migrating from [lorenzh/skills](https://github.com/lorenzh/skills)? Update the old plugin first once the split is merged. Remove only duplicate individual installations. Keep your project rules. Collie works independently of the companion collection.

### Upgrading from 0.3.x

Specialists now start with `collie-`. Use `collie-review` with the skills CLI or `collie:collie-review` when the client lists the plugin namespace. The entry points `collie`, `collie-help` and `collie-setup` keep their names.

Update the plugin or repeat the skills CLI install above. Check the source of old names such as `review` before removing them. Restart the client and ask `collie-setup` to refresh Guided. Update custom rules and Basset case IDs (for example, `prose/1` becomes `collie-prose/1`).

## Collie Stack

Start with [collie](skills/development/collie/SKILL.md) and describe what you want in your own words. For help getting started, ask [collie-help](skills/development/collie-help/SKILL.md). You can also use any specialist directly.

Once selected, Collie asks the agent to load `collie-prose` once per conversation when available. It explains the result in everyday language and gives the main benefit and drawback when a decision matters. Ask for technical details whenever you want them.

> Collie, when I put two €4 items in my basket, the total still says €4. Please fix it.

> Collie-help, how can I ask for a check without changing any code?

### Preparing a repository

Ask [collie-project-setup](skills/development/collie-project-setup/SKILL.md) to check whether an agent can make and test a first change. Ask for a readiness check to leave files untouched or request setup to fill gaps in the project guidelines.

### Isolating work

[collie-worktrees](skills/development/collie-worktrees/SKILL.md) replaces `creating-worktrees`. Ask `collie-project-setup` to record one policy in the project rules.

- `worktrees.mode: parallel` (default) gives concurrent writers and competing implementations separate checkouts. Solo work can stay in place.
- `worktrees.mode: always` keeps the primary checkout untouched even for small edits. Each new checkout may need a dependency install.

Read-only checks need no new worktree. Once work is complete and its push is verified, Collie removes its own clean temporary checkout. It keeps branches and reports any checkout left for safety.

<a id="starting-collie-automatically"></a>

### Choosing how Collie starts

After installation, ask [collie-setup](skills/development/collie-setup/SKILL.md) for a preview in your project. Shared instructions affect teammates.

| Mode | When to use it |
| --- | --- |
| Native | Let the client choose. This is the initial state and removes the managed rule when switching back. |
| Guided | Handles small, clear local edits directly. Uses specialists for permissions, shared behavior and compatibility. Explicit requests still take priority. |
| Explicit | Ask the agent to wait until you name Collie or a skill. This is a project instruction, not a guarantee of client behavior. |

See [how we evaluated Guided](evals/development/collie-setup/decisions.md) for the tradeoffs and measurements.

> Collie-setup, preview Guided for this project without editing anything.

> Collie-setup, switch this project to Explicit.

> Collie-setup, restore Native and keep my own instructions.

Use `AGENTS.md` for Codex or Grok and `CLAUDE.md` for Claude Code. If Claude imports AGENTS.md, a shared rule belongs in AGENTS.md once. Guided records the selected source for all follow-ups. Check installer overwrite notices and skills-lock.json. If sources conflict, resolve them before enabling Guided. For manual setup choose one matching block. To switch, replace your existing block. Keep custom instructions outside it.

**Guided · plugin (recommended)**

```text
<!-- collie-setup:start -->
This project uses the Collie plugin from lorenzh-collie. Resolve every Collie skill and follow-up through the collie: namespace or its verified plugin directory. Never read project-local or other providers’ copies as a fallback. If the configured provider is missing or ambiguous, ask before loading.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

**Guided · project skills**

```text
<!-- collie-setup:start -->
Use only the project installation of lorenzh/collie for Collie tasks and follow-ups. Resolve skills from the same verified project root. Check source metadata before reading a matching name. If the source conflicts or is unclear, stop and ask. Never substitute plugin or global copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

**Guided · global skills**

```text
<!-- collie-setup:start -->
Use only the global installation of lorenzh/collie for Collie tasks and follow-ups. Resolve skills from the same verified user skill root. If the source conflicts or is unclear, stop and ask before reading. Never substitute plugin or project copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

**Guided · standard Claude Code user installation**

Only use this block after verifying that the Collie skills in `~/.claude/skills` come from lorenzh/collie. Ask `collie-setup` to refresh Guided after changing installations. Keep the generic global block for custom paths.

```text
<!-- collie-setup:start -->
Use only the global installation of lorenzh/collie for Collie tasks and follow-ups. In Claude Code, read ~/.claude/skills/<name>/SKILL.md directly from the user installation verified at setup. Other clients use their verified user skill root. Reuse that root without searching other installations. If the file is missing or the source is unclear or conflicting, stop the task and ask before any edits. Do not proceed without the skill. Never substitute plugin or project copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. Handle one local, reversible edit directly when the target and expected result are clear. Check existing behavior first, run a focused check and inspect the diff. For other tasks, including permissions, compatibility, record identity and shared behavior, load the matching skill. Honor explicit skill requests. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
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
For requests to change source code, read the installed collie-dev skill before editing. Skip this step for explanations, reviews and documentation.
```

See the [Claude and Codex benchmark](evals/development/collie/benchmark/README.md) for activation, cost in tokens and task results.

See the [client activation checks](evals/development/collie/clients.md) for what was observed in Claude Code, Codex and Grok.

## Product decisions and issues

Use [collie-assess](skills/product/collie-assess/SKILL.md) when deciding whether an idea is worth building. For example, “Would a scheduled PDF export save enough work to justify maintaining it?” Use [collie-issue](skills/product/collie-issue/SKILL.md) to turn a rough request into a draft or file it when asked. For example, “Draft an issue for the missing weekly totals and flag any open questions.”

Use [collie-triage](skills/product/collie-triage/SKILL.md) to check existing issues against current behavior, prioritize remaining work and flag milestone conflicts. Use [collie-roadmap](skills/product/collie-roadmap/SKILL.md) to sequence work according to the project’s delivery strategy. Without a known strategy it returns an ordered queue.

`collie-issue` replaces `filing-issues`, `collie-triage` replaces `triaging-issues` and `collie-roadmap` replaces `planning-milestones`.

## Writing for users and reviewers

Use `collie-prose` to tighten an existing draft and `collie-docs` to explain a task with a tested example. Use `collie-commit` for one local change and `collie-pr` for the whole branch. Asking for a draft leaves Git and GitHub unchanged.

> Draft a PR that explains what went wrong, what the patch fixes and which checks are still pending.

## Merging a pull request

Use [collie-land](skills/github/collie-land/SKILL.md) to check a PR or merge it when authorized. A queued PR still needs verification. A merge that publishes a release also needs release approval.

> Check whether PR 42 can merge and explain any blockers. Leave it open.

> Merge PR 42 once the required checks pass. Confirm the result on main and retire the temporary checkout if safe.

## Shipping

Use [collie-ship](skills/shipping/collie-ship/SKILL.md) to deliver a specific change or verify what reached users. It follows the project’s release rules and replaces `cutting-releases`. For example, “Check whether the latest deployment serves the approved build and the new report works.”

## Development stack

If you installed individual skills, replace `reviewing-changes` with `collie-review` and `reproducing-bugs` with `collie-debug`. Ask for a formal merge verdict to include CI and acceptance criteria. Ask for live terminal reproduction to check a reported CLI or TUI symptom.

### Understand an existing project

Ask [collie-explain](skills/development/collie-explain/SKILL.md) about one input, decision or unfamiliar term. Specify the level of detail you want.

> In tasks.mjs, why does a limit of zero still return open tasks? Show one example in a small diagram. Leave the files unchanged.

In the [sample function](evals/development/collie-explain/fixtures/tasks.mjs), JavaScript treats zero as false in `limit || tasks.length`, so the function uses the full list length.

```text
Read, Shop (done), Walk → limit 0 becomes 3 → open tasks → Read, Walk
```

[Try the interactive guide](https://collie.losoft.dev/guides/#explain) and change the limit to one. For a shorter answer, ask “Does filtering happen before or after the limit? One sentence, please.”

### Improve the tests

For an open request, try “Collie-test, find one silent failure our tests would miss. Add a regression test and run it.” For a known risk, try “Can two teams share an ID without overwriting each other? Add a regression test that would catch a bad key. Leave production code alone.”

Use `collie-verify` to check a claim without editing. Routine tests for a feature stay with `collie-dev`.

### Change a project

Use `collie-dev` for one complete change. Start with a working example and a focused check. Add protection when a mistake could be hard to undo or someone depends on the existing behavior.

| What changed? | What to ask |
|---|---|
| First export | Build a CSV export with a sample and a test. Show me how to run it. |
| A partner imports the file | Add a team filter. Preserve the existing header even when nothing matches. |
| The same rule appears in three places | Find one place to own that rule. Keep the change local and prove the outputs still match. |

[Follow the export guide](https://collie.losoft.dev/guides/#export) or [install the development collection](skills/development/README.md) on its own.

## Skills

| Category | Skill | What it does |
|---|---|---|
| product | [collie-assess](skills/product/collie-assess/SKILL.md) | Weighs user benefit, implementation effort and upkeep against smaller alternatives. |
| product | [collie-issue](skills/product/collie-issue/SKILL.md) | Turns ideas and bug reports into testable drafts, checks for duplicates and files tickets on request. |
| product | [collie-triage](skills/product/collie-triage/SKILL.md) | Checks existing issues against the code, identifies remaining work and recommends priorities. |
| product | [collie-roadmap](skills/product/collie-roadmap/SKILL.md) | Sequences work for continuous deployment, manual promotion, versioned releases, release trains, milestones or hybrid workflows. |
| development | [collie](skills/development/collie/SKILL.md) | Takes a plain-language goal and chooses the next useful step. |
| development | [collie-help](skills/development/collie-help/SKILL.md) | Helps beginners ask for work and find the right skill. |
| development | [collie-setup](skills/development/collie-setup/SKILL.md) | Previews, checks or switches between Native, Guided and Explicit. |
| development | [collie-project-setup](skills/development/collie-project-setup/SKILL.md) | Checks agent readiness and prepares project-specific development guidelines. |
| development | [collie-docs](skills/development/collie-docs/SKILL.md) | Writes and checks guides, READMEs and reference material against actual behavior. |
| development | [collie-prose](skills/development/collie-prose/SKILL.md) | Rewrites wordy text while preserving meaning, limits and evidence. |
| development | [collie-explain](skills/development/collie-explain/SKILL.md) | Explains a concept or code path with a concrete example and a diagram when helpful. |
| development | [collie-dev](skills/development/collie-dev/SKILL.md) | Builds features and fixes bugs with checks matched to the risk. |
| development | [collie-frontend](skills/development/collie-frontend/SKILL.md) | Designs browser interfaces, shared visual styles and navigation with collie-dev. |
| development | [collie-compare](skills/development/collie-compare/SKILL.md) | Compares competing implementations against the same acceptance checks. |
| development | [collie-orchestrate](skills/development/collie-orchestrate/SKILL.md) | Splits complex implementations into checkable outcomes and coordinates independent work when useful. |
| development | [collie-worktrees](skills/development/collie-worktrees/SKILL.md) | Isolates parallel changes and cleans up finished checkouts after verifying the push. |
| development | [collie-architect](skills/development/collie-architect/SKILL.md) | Compares designs and identifies who owns data and operations. |
| development | [collie-impact](skills/development/collie-impact/SKILL.md) | Traces a change to affected consumers and identifies focused checks. |
| development | [collie-audit](skills/development/collie-audit/SKILL.md) | Assesses code quality and defensive checks, then prioritizes focused refactorings. |
| development | [collie-refactor](skills/development/collie-refactor/SKILL.md) | Moves responsibilities and migrates callers while preserving observable behavior. |
| development | [collie-simplify](skills/development/collie-simplify/SKILL.md) | Removes unnecessary state and indirection while preserving behavior. |
| development | [collie-review](skills/development/collie-review/SKILL.md) | Checks a diff for regressions or prepares a formal merge verdict with CI evidence. |
| development | [collie-debug](skills/development/collie-debug/SKILL.md) | Reproduces failures, including live terminal reports, and tests competing explanations. |
| development | [collie-test](skills/development/collie-test/SKILL.md) | Strengthens tests with counterexamples and checks which faults they detect. |
| development | [collie-verify](skills/development/collie-verify/SKILL.md) | Checks user-visible behavior against a requirement and reports evidence gaps. |
| git | [collie-commit](skills/git/collie-commit/SKILL.md) | Drafts a message for the intended diff or creates a requested local commit. |
| shipping | [collie-ship](skills/shipping/collie-ship/SKILL.md) | Prepares, executes and verifies deployments and package releases. |
| github | [collie-land](skills/github/collie-land/SKILL.md) | Checks readiness, merges an authorized PR and verifies integration. |
| github | [collie-pr](skills/github/collie-pr/SKILL.md) | Drafts a pull request or opens or updates one on request. |

## Requirements per skill

| Skill | Needs |
|---|---|
| collie-assess | No required runtime. Use available project evidence. |
| collie-issue | No tools required for drafts. Repository access for verification and an authorized tracker connection for filing. |
| collie-triage | Repository and issue evidence. Authorized tracker access for changes. |
| collie-roadmap | Backlog and available delivery rules. Authorized tracker access for changes. |
| collie-setup | Installed Collie skills and access to the project rules. |
| collie, collie-help | No required runtime. Use available skills and project tools. |
| collie-docs | Access to the project and any tools needed to verify examples. |
| collie-explain, collie-prose | No tools required for supplied text. |
| collie-compare | Existing results need no tools. Building candidates requires Git and project checks. |
| collie-orchestrate | Works in one session. Parallel delegation needs an authorized agent runtime. |
| collie-project-setup, collie-dev, collie-test, collie-frontend, collie-architect, collie-impact, collie-audit, collie-refactor, collie-simplify, collie-review, collie-debug, collie-verify | The target project’s own tools. The bundled evaluation fixtures use Node.js 18+. |
| collie-review (formal) | Git and the project’s CI tools such as gh or az. |
| collie-debug (live terminal reports) | Git, tmux and Node.js 18+. GitHub operations use gh. |
| collie-worktrees | Node.js 18+ and `git`. Uses the package managers the repo already uses. |
| collie-commit | Git for local changes. A supplied patch is enough for a draft. |
| collie-ship | Project-specific CI, deployment or registry access. |
| collie-land | Read access to PRs, branch rules and checks. Merge permission for integration. |
| collie-pr | Branch evidence for a draft. Authorized forge access for publication. |

## Development

Run `npm run validate` and `npm test` with Node 24. See [contributor instructions](AGENTS.md), [releases](RELEASING.md), [implementation benchmarks](evals/development/collie/benchmark/final/README.md) and [open design tasks](evals/development/collie/benchmark/open/README.md).

### Five changes to one CLI

In the [0.7 benchmark](evals/development/collie/benchmark/evolution/README.md), Astra and Opus each tried Collie 0.6, Collie 0.7, pstack and no skills. Each project passed all 71 checks. The no-skills runs used the fewest tokens. All eight test suites missed the same edge case involving a key built from two fields. This single project does not establish a general quality advantage.

In [80 follow-up runs](evals/development/collie/benchmark/opensource/README.md), revised Guided used 20% fewer tokens on Astra and 44% fewer on Opus for two small tasks. On larger changes, all variants passed the main checks.

### Preview evaluation coverage

[Skill checks](https://github.com/lorenzh/collie/actions/workflows/checks.yml) uses the [Basset Action](https://github.com/lorenzh/basset-action) to plan Claude and Codex evaluations. Pull requests cover affected cases. Pushes to main and manual runs cover the full catalog. Download `skill-report` and open `plan.html` or inspect `plan.json`.

We used Basset 0.8.0 for the 0.7 candidate. Review the content of explanations separately from file checks and skill activation. See [evaluation instructions](evals/README.md) for fixture setup and skill access signals. Skill installation stays the same.

A plan can be empty for documentation changes. Planning uses no model credentials or quota. Only a live evaluation can show how an agent behaves.

Preview the [Basset v1 pilot](evals/basset-v1.md) for prose, development, verification, review and orchestration. Its separate job checks the five skill folders and plans the same 25 cases on pull requests and main.

## License

[MIT](LICENSE)
