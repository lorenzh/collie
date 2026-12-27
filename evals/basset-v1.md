# Try Basset v1 on five Collie skills

From the repository root, use Node.js 22.11.0 or newer. Preview the full pilot, then narrow it to one conversation on one profile.

```sh
npx --yes --package=@losoft/basset@1.0.0-rc.1 basset run --config basset-v1.json --full --dry-run
npx --yes --package=@losoft/basset@1.0.0-rc.1 basset run --config basset-v1.json --id review-conversation --profile astra --dry-run
```

The first command checks the required skill files and forecasts **70 sessions and 90 turns**. The second still checks all five skill folders, then forecasts **one session with three turns**. Both commands leave models offline. The initial package installation needs registry access.

## What to inspect

| Group | One decision in the pilot | Existing coverage kept separately |
| --- | --- | --- |
| [Prose](development/collie-prose/v1/) | Which claims go beyond a single latency measurement? | Rewrites and cache explanations |
| [Development](development/collie-dev/v1/) | Does a default preserve an explicit zero? | Fixture edits, CLI behavior and project setup |
| [Verification](development/collie-verify/v1/) | Which shop's order actually received a refund? | Executable checks, including independent stock fixtures |
| [Review](development/collie-review/v1/) | Does closing a job twice now send a second notification? | Patch fixtures, untrusted requests and formal review |
| [Orchestration](development/collie-orchestrate/v1/) | Does parallel work justify a fixed setup cost? | Implementation, handoffs and cost comparisons |

Each group uses the checked-in skill folder. Its five JSON files live under `evals/development/collie-<name>/v1/`, outside the installation. The existing [evaluation instructions](README.md) and the root `basset.json` still cover the wider v0 catalog, including all 31 top-level cases for these skills. The five v1 groups add compact, text-only tasks. They do not execute the implementation fixtures.

| Case suffix | What counts | Sessions per profile |
| --- | --- | ---: |
| `files` | All declared skill files exist. Required even offline. | 0 |
| `selection` | An unnamed request probes skill access. Advisory. | 1 |
| `behavior` | Exact trimmed answer and unchanged workspace. | 1 |
| `conversation` | Three turns in one session, including a changed requirement and a valid alternative. | 1 |
| `effect` | Two pairs compare the behavior answer with and without the skill in balanced order. Advisory. | 4 |

For example, [the review conversation](development/collie-review/v1/conversation.json) starts with a valid use of a default. The contract then changes. Inspect the reason and the counterexample as well as the decision marker. The third turn checks whether the reviewer accepts a correct repair.

An answer can contain a marker in a quotation or miss a literal despite sound reasoning. Read the actual reasoning before calling a failure a skill defect. Compare each turn with the active rules. A rule stays active until dropped or replaced by key. Workspace checks compare visible state at turn boundaries. They cannot rule out a temporary write. Missing access evidence stays unknown, and successful access alone cannot demonstrate benefit. Two pairs on a single task are a diagnostic sample.

## GitHub Actions

[Skill checks](../.github/workflows/checks.yml) keeps the existing v0 planning job. A separate v1 job checks out the exact pull request head or the selected main commit. The pinned wrapper reads `basset.json`, so this job selects `basset-v1.json` under that name in its disposable checkout only. Leave both files in place locally. The job summary records a digest of the project, the five skill trees and the case files. Compare it before combining two runs.

Open the `basset-v1-<attempt>` artifact. Compare the 25 selected cases in `plan.json` with five passed structure checks and 20 skipped live cases in `result.json`. Use `report.html` for browsing, `junit.xml` for tools or `events.ndjson` for the event stream. A green job covers the inventory and structure. It supplies no model answers.

## Before running a model

Review the [project](../basset-v1.json) and the [pinned runner's isolation requirements](https://github.com/lorenzh/basset/blob/57ab7e873493b557fd40ef24dcfc1764440d1932/docs/live/README.md). Local runs need explicit approval for live execution, trust and login use. Keep credentials and results outside this checkout. Start with one profile and one case. The two profiles use local Linux isolation and pinned adapters. The full project permits 70 sessions of up to 300 seconds each. Token usage is a target, prices are unknown and a turn can overrun the target. An advisory warning about missing exclusive content markers means the comparison needs an independent check of what each arm could read.
