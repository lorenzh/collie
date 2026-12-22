# AGENTS.md

Agent skills for anyone, installed with the `skills` CLI (`npx skills add lorenzh/collie`).
No build and no dependencies — the deliverables are the skill folders.

## Commands

| Task | Command |
|---|---|
| Scaffold a skill | `node scripts/new-skill.mjs <category>/<name>` |
| Scaffold a skill with evals | `node scripts/new-skill.mjs <category>/<name> --evals` |
| Validate all skills | `node scripts/validate-skills.mjs` |
| Run script tests | `npm test` |
| List what the CLI discovers | `npx skills add ./ --list` |
| Install one skill locally | `npx skills add ./ --skill <name>` |

## Layout

| Path | Holds |
|---|---|
| `skills/<category>/<name>/` | One skill: `SKILL.md`, optional `references/`, `scripts/`, `tests/`, `templates/` |
| `evals/<category>/<name>/` | Eval scenarios (`evals.json`) and inputs per skill in the same category; not installed |
| `templates/SKILL.md.tmpl` | Authoritative skill skeleton for `new-skill.mjs` |
| `templates/evals/` | Behavioral eval scaffold source for `new-skill.mjs --evals` |
| `scripts/` | Repo tooling (Node, no dependencies) |
| `.claude-plugin/` | Claude plugin manifest (`plugin.json`, one `skills` entry per category) and marketplace (`marketplace.json`) |
| `.codex-plugin/`, `.agents/plugins/` | Codex plugin manifest (`plugin.json`, `skills` is `./skills/`; Codex scans it recursively) and Codex marketplace (`marketplace.json`) |
| `.grok-plugin/`, `skills/.grok-plugin/` | Grok marketplace (`source` is `./skills`, because a source of `./` is dropped) and two manifests. The repo-root manifest lists `./skills/` for `grok plugin install .`. The manifest in `skills/` lists each category (the marketplace counter looks one level down) and points `agents` at a missing path so the `agents` category is not loaded as subagents |

## Categories

| Category | Holds |
|---|---|
| `product` | Product decisions, issue triage and delivery planning |
| `development` | Software development, diagnosis and behavior verification |
| `git` | Local commits and commit messages |
| `github` | Pull requests |
| `shipping` | Delivery and release checks |

## Skills

| Skill | Category |
|---|---|
| [assess](skills/product/assess/SKILL.md) | `product` |
| [issue](skills/product/issue/SKILL.md) | `product` |
| [triage](skills/product/triage/SKILL.md) | `product` |
| [roadmap](skills/product/roadmap/SKILL.md) | `product` |
| [collie](skills/development/collie/SKILL.md) | `development` |
| [collie-help](skills/development/collie-help/SKILL.md) | `development` |
| [collie-setup](skills/development/collie-setup/SKILL.md) | `development` |
| [project-setup](skills/development/project-setup/SKILL.md) | `development` |
| [docs](skills/development/docs/SKILL.md) | `development` |
| [prose](skills/development/prose/SKILL.md) | `development` |
| [dev](skills/development/dev/SKILL.md) | `development` |
| [orchestrate](skills/development/orchestrate/SKILL.md) | `development` |
| [worktrees](skills/development/worktrees/SKILL.md) | `development` |
| [architect](skills/development/architect/SKILL.md) | `development` |
| [impact](skills/development/impact/SKILL.md) | `development` |
| [audit](skills/development/audit/SKILL.md) | `development` |
| [refactor](skills/development/refactor/SKILL.md) | `development` |
| [simplify](skills/development/simplify/SKILL.md) | `development` |
| [review](skills/development/review/SKILL.md) | `development` |
| [debug](skills/development/debug/SKILL.md) | `development` |
| [verify](skills/development/verify/SKILL.md) | `development` |
| [commit](skills/git/commit/SKILL.md) | `git` |
| [ship](skills/shipping/ship/SKILL.md) | `shipping` |
| [pr](skills/github/pr/SKILL.md) | `github` |

## Conventions

- Write every skill’s `description` in English, including example requests. Keep examples in other languages in the evaluation files.
- Keep skills generic. Put local preferences in user or project rules and use sensible defaults.
- `name` in frontmatter equals the folder name: lowercase letters, digits, hyphens, max. 64 characters, never "anthropic" or "claude".
- Keep skills exactly two levels deep: `skills/<category>/<name>/`. Category names use lowercase letters and single hyphens.
- Keep skill names unique across categories. The frontmatter name equals the leaf folder name.
- Keep `SKILL.md` out of the repo root, `skills/` and category folders. Those files shadow the skills below them.
- Keep template files as `*.tmpl`. When `skills/` is empty the CLI searches the whole repo and scans any `SKILL.md` it finds, including a template's.
- Put eval scenarios and eval run output under `evals/<category>/<name>/`, outside the skill folder. Each eval folder must match a skill in the same category. `evals/**/results/` is gitignored.
- Write placeholders for local paths in `skills/` and `evals/`: `<scratch>/…`, `/home/<user>/…`. The validator rejects `/home/<name>`, `/Users/<name>`, `C:\Users\<name>` and `/tmp/claude-<uid>/-…` paths outside `evals/**/results/` (ASCII names of letters, digits, `.`, `_`, `-` only); only placeholders and the exact fake names in `FIXTURE_NAMES` (`scripts/validate-skills.mjs`) pass. It also rejects likely secrets (tokens, keys, passwords); fixtures use placeholders or the fake values in `FIXTURE_SECRETS`.
- Link every file in `references/` from `SKILL.md`; the validator fails on a link to a missing file.
- Write skill scripts in Node ≥18 ESM (`.mjs`) or Python 3, standard library only. Repo tooling under `scripts/` stays Node. Name a skill's runtime in the README requirements table.
- `.grok-plugin/plugin.json`, `skills/.grok-plugin/plugin.json`, `.codex-plugin/plugin.json` and `.claude-plugin/plugin.json` carry the same `version`. Prepare versions with `node scripts/version.mjs X.Y.Z`. See RELEASING.md. Keep `marketplace.json` versionless.

## Development

Keep the skill index and evaluation cases in sync. Validate with npm run validate and npm test. See RELEASING.md for releases. Never publish Pages without owner approval.
