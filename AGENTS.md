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

## Categories

| Category | Holds |
|---|---|
| `product` | Product decisions, issue triage and delivery planning |
| `development` | Software development, diagnosis and behavior verification |
| `git` | Local commits and commit messages |
| `github` | Pull requests |
| `shipping` | Delivery and release checks |

## Skills

Use [the engineering principles](PRINCIPLES.md) when changing skills. Keep each skill usable on its own.

| Skill | Category |
|---|---|
| [collie-assess](skills/product/collie-assess/SKILL.md) | `product` |
| [collie-issue](skills/product/collie-issue/SKILL.md) | `product` |
| [collie-triage](skills/product/collie-triage/SKILL.md) | `product` |
| [collie-roadmap](skills/product/collie-roadmap/SKILL.md) | `product` |
| [collie](skills/development/collie/SKILL.md) | `development` |
| [collie-help](skills/development/collie-help/SKILL.md) | `development` |
| [collie-setup](skills/development/collie-setup/SKILL.md) | `development` |
| [collie-project-setup](skills/development/collie-project-setup/SKILL.md) | `development` |
| [collie-docs](skills/development/collie-docs/SKILL.md) | `development` |
| [collie-prose](skills/development/collie-prose/SKILL.md) | `development` |
| [collie-explain](skills/development/collie-explain/SKILL.md) | `development` |
| [collie-dev](skills/development/collie-dev/SKILL.md) | `development` |
| [collie-frontend](skills/development/collie-frontend/SKILL.md) | `development` |
| [collie-compare](skills/development/collie-compare/SKILL.md) | `development` |
| [collie-orchestrate](skills/development/collie-orchestrate/SKILL.md) | `development` |
| [collie-worktrees](skills/development/collie-worktrees/SKILL.md) | `development` |
| [collie-architect](skills/development/collie-architect/SKILL.md) | `development` |
| [collie-impact](skills/development/collie-impact/SKILL.md) | `development` |
| [collie-audit](skills/development/collie-audit/SKILL.md) | `development` |
| [collie-refactor](skills/development/collie-refactor/SKILL.md) | `development` |
| [collie-simplify](skills/development/collie-simplify/SKILL.md) | `development` |
| [collie-review](skills/development/collie-review/SKILL.md) | `development` |
| [collie-debug](skills/development/collie-debug/SKILL.md) | `development` |
| [collie-test](skills/development/collie-test/SKILL.md) | `development` |
| [collie-verify](skills/development/collie-verify/SKILL.md) | `development` |
| [collie-commit](skills/git/collie-commit/SKILL.md) | `git` |
| [collie-ship](skills/shipping/collie-ship/SKILL.md) | `shipping` |
| [collie-land](skills/github/collie-land/SKILL.md) | `github` |
| [collie-pr](skills/github/collie-pr/SKILL.md) | `github` |

## Conventions

- Write every skill’s `description` in English, including example requests. Keep examples in other languages in the evaluation files.
- Keep skills generic. Put local preferences in user or project rules and use sensible defaults.
- `name` in frontmatter equals the folder name: lowercase letters, digits, hyphens, max. 64 characters, never "anthropic" or "claude".
- Keep skills exactly two levels deep: `skills/<category>/<name>/`. Category names use lowercase letters and single hyphens.
- Reserve `collie` for the entry point. Prefix every specialist with `collie-`, e.g. `development/collie-review`. Keep skill names unique across categories. The frontmatter name equals the leaf folder name.
- Keep `SKILL.md` out of the repo root, `skills/` and category folders. Those files shadow the skills below them.
- Keep template files as `*.tmpl`. When `skills/` is empty the CLI searches the whole repo and scans any `SKILL.md` it finds, including a template's.
- Put eval scenarios and eval run output under `evals/<category>/<name>/`, outside the skill folder. Each eval folder must match a skill in the same category. `evals/**/results/` is gitignored.
- Write placeholders for local paths in `skills/` and `evals/`: `<scratch>/…`, `/home/<user>/…`. The validator rejects `/home/<name>`, `/Users/<name>`, `C:\Users\<name>` and `/tmp/claude-<uid>/-…` paths outside `evals/**/results/` (ASCII names of letters, digits, `.`, `_`, `-` only); only placeholders and the exact fake names in `FIXTURE_NAMES` (`scripts/validate-skills.mjs`) pass. It also rejects likely secrets (tokens, keys, passwords); fixtures use placeholders or the fake values in `FIXTURE_SECRETS`.
- Link every file in `references/` from `SKILL.md`; the validator fails on a link to a missing file.
- Write skill scripts in Node ≥18 ESM (`.mjs`) or Python 3, standard library only. Repo tooling under `scripts/` stays Node. Name a skill's runtime in the README requirements table.
- `.codex-plugin/plugin.json` and `.claude-plugin/plugin.json` carry the same `version`. Prepare versions with `node scripts/version.mjs X.Y.Z`. See RELEASING.md. Keep `marketplace.json` versionless.

## Development

Keep the skill index and evaluation cases in sync. Validate with npm run validate and npm test. See RELEASING.md for releases. Never publish Pages without owner approval.
