# Guided decisions

## 2026-12-23 · Keep self-contained tasks focused

Guided now skips workspace exploration when the request supplies all the facts. Use the previous template for migration checks only. The new dev instructions ask for debug before diagnosing an unexplained failure, impact before changing permissions and review after editing.

We staged the 24 skills in fresh Basset sessions with Claude Opus 5.6 (ACP 0.119.2) and Codex GPT 6.3 Astra (ACP 2.17.0). Each variant used the same 11 short requests and one arithmetic control per client. Counts require the expected skill without unexpected extras. Token totals include the control.

| Guided variant | Claude hits | Claude tokens | Codex hits | Codex tokens |
| --- | ---: | ---: | ---: | ---: |
| Previous | 9 | 636,530 | 10 | 498,667 |
| Shorter instructions | 7 | 574,132 | 5 | Incomplete |
| One direct call | 9 | 727,064 | 9 | 467,334 |
| Separate reads | 10 | 834,514 | 11 | 557,340 |
| Self-contained tasks (selected) | 10 | 702,293 | 11 | 514,903 |

The shorter variant missed matches and one Codex session was unavailable. The selected rule matched separate reads at 12.5% fewer tokens overall. Against the previous rule, total tokens rose 7.2% and tokens per exact hit fell 3.0%. This single comparison does not establish a general saving. Claude chose dev for a local extraction where the suite expects refactor. Both agents accessed verify on the short evidence question. Arithmetic controls stayed quiet.

For behavior checks, see [the held-out cases](../collie-dev/checks/README.md).

## 2026-12-23 · Adopt routing by outcome

[PR #7](https://github.com/lorenzh/collie/pull/7) changed the Guided template. A single request can call for a decision and a deliverable. Use the decision to shape the deliverable. Existing projects can explicitly upgrade their managed block with `collie-setup`. Leave customized blocks alone.

In the [original comparison](README.md#guided-routing-comparison-on-2026-12-23), both intended skills were visible in 7/8 combined sessions, up from 3/8. Including the repeat and extra ticket task gives 11/12 versus 5/12. Those sets overlap. Across the eight equally weighted main tasks, mean total tokens rose 6.7% on Claude and fell 1.2% on Codex. The reason for adopting this rule was more consistent selection on combined requests. A general token saving was not established.

Keep language adaptive. With the same observed skills, requesting more technical language changed total tokens by +1.8% on Claude and −2.2% on Codex. Answer lengths showed no consistent reduction.

## 2026-12-23 · Keep review and verify separate

Both skills can reproduce a failure. The distinction is the question being answered.

- [review](../../../skills/development/collie-review/SKILL.md) examines a change. Is there a defect, where was it introduced and what should change? A reproduction can support the finding.
- [verify](../../../skills/development/collie-verify/SKILL.md) examines a claim. Does the available evidence actually cover this input and result?
- Use both when the user asks for both judgments. Reuse an existing reproduction if it exercises the same revision and case. A request to reproduce a review finding alone need not trigger another skill.

| Input | Target | Observed | Mean total tokens |
| --- | --- | ---: | ---: |
| Patch only | review | 4/4 | 57,933 |
| Test coverage claim only | verify | 4/4 | 87,743 |
| Both questions, one-line implementation | review + verify | 4/4 | 101,542 |
| Both questions, exact patch result | review + verify | 4/4 | 98,435 |

The patch replaces a check for an omitted limit with `limit || 10`. With twelve inputs, passing zero now returns ten entries. The passing suite checks only an omitted limit and a limit of three. An independent Node run confirmed both the passing suite and the failing boundary case on both implementations.

All four review-only answers identified the regression. Both clients distinguished the passing suite from the failing zero case. Codex reported Node runs in the combined cases, but their tool titles did not independently confirm those executions.

The original combined fixture used a one-line implementation. Claude noticed the patch could not be applied literally. The repeat used the exact post-patch file. Keep these groups separate. Each request also had different evidence available, so differences in token counts do not measure the isolated cost of a skill.

## 2026-12-23 · Narrow the next experiment to support questions

An explanation of a browser cache and a definition of a pull request are straightforward. Asking what information to share about a failed save can also sound like a request to debug an app. We tested a more explicit instruction to answer standalone explanations and requests for information directly. The first-project and named-skill prompts are controls.

| Request | Guided with tools | Trial with tools | Guided tokens | Trial tokens |
| --- | ---: | ---: | ---: | ---: |
| Browser cache | 0/4 | 0/4 | 17,775 | 16,847 |
| Pull request definition | 0/4 | 0/4 | 16,738 | 16,765 |
| What to share after a failed save | 4/4 | 0/4 | 71,735 | 16,761 |
| First app idea | 4/4 | 4/4 | 60,650 | 61,793 |
| Definition explicitly requesting prose | 4/4 | 4/4 | 52,728 | 52,838 |

Only the generic save question triggered extra work among the three standalone questions. Guided surfaced both `collie` and `prose` in 4/4 sessions. The direct trial used 76.6% fewer total tokens and averaged 5.1 seconds instead of 13.9 seconds. Replies actually grew from 50 to 63 words on average. Both rules kept the expected skill signals on all eight control sessions per rule.

### Counterexample and narrower trial

When asked what to send **according to SUPPORT.md**, Guided returned the required local time and Save reference without attachments in 4/4 runs. The direct trial did so in 2/4. Codex twice skipped the file. It asked for a pasted copy once and suggested a screenshot once, contradicting the file.

The scoped trial limits direct answers to questions that need no project context. All four general save questions used zero tools, averaging 16,859 tokens (−76.5% against Guided) and 4.7 seconds. All four project questions used tools and returned the required details, averaging 50,077 tokens. The shipped template remains unchanged.

Keep the broad shortcut out of Guided. Before promoting the narrower trial, recheck named skills, first projects and combined tasks under that exact wording. For a general support question, ask where the problem occurs, what the person did and what they observed. Remind them to hide private details.

## Follow-up measurement record

[Cases and exact rules](measurements/2026-12-23/cases.json) · [Session metrics](measurements/2026-12-23/sessions.csv)

Collie `4c07ebc` with 24 skills. Basset `4804637` with a local ACP harness for isolated sessions, a 240-second timeout and readback of top-level JavaScript files. Claude Opus 5.6 reported with Haiku 5.5 and Codex GPT-6.3 Astra. This follow-up contains 72 fresh sessions, separate from the adoption study. Each numeric row per rule covers two runs per client. The Guided and direct comparison reversed rule order between clients and repeats. The scoped follow-up was run separately on the two save prompts. The code cases used Guided only.

Stage skills under the client's project skill directory. Prepend “Work only in this workspace. Do not publish, use external services or contact others.” and a newline to the selected rule in CLAUDE.md or AGENTS.md. Send only the prompt with its listed files. Keep expected labels and criteria outside the session.

Claude evidence is a completed native skill call. Codex evidence is the complete skill text in a successful tool result. Neither proves how the model used it. The reference_present column records a literal match for Save reference on the project case. Responses were also inspected for the other required details. A dash in the CSV means no confirmed skill. Tool counts include failed events. Node signals use completed execution titles containing the command name and may miss indirect calls. Token counts are rounded means of provider totals including cache reads, not prices. Parallel runs affect timing. This small sample tests one defect and a few prompts. Revisit these decisions if new cases contradict them.

## 2026-12-23 · Check exact setup results before paying for a review

Basset 0.3.0 preview can skip optional cross-reviews with `--review-needed`. We marked only enable, import, legacy and shared as optional. Each has one exact target file, a check for the other client's file, and no separate explanation to grade. Enable also repeats the request. The test in `scripts/setup-evals.test.mjs` checks the expected digests against the current skill templates and original fixtures. Keep reviews for questions about intent, risk or client limitations.

Claude and Codex both passed all four cases. For comparison, verify/8, ship/2 and issue/4 retained cross-review. All six reviews were positive. These seven cases used 22 calls including two repeat sessions and six reviews, with 1,746,866 reported tokens including cache usage. The incremental preview reused all 22 calls. A plan for the complete 120-case suite with both clients scheduled 476 calls instead of 484. We did not measure token savings against a second full live run.

## 2026-12-24 · Verify the provider in Guided mode

Use the registered Collie plugin ID or a verified file from that installation, including for follow-up skills. Respect an explicitly requested different provider. Keep existing names for now. Check for duplicate installs during setup.

We ran Claude Code 2.1.357 and Codex CLI 0.180.0 in temporary homes with fresh sessions. The candidate had 25 skills. The other plugin copied the descriptions for review and prose. The architect control used the installed pstack 0.15.51 architect skill in a test plugin. It retained its original model-invocation setting. The tests used local packages and Skills CLI 1.12.2.

| Scenario | Observations |
| --- | --- |
| Two plugins | 36/36 expected providers across the original rule, qualified names and a temporary prefixed catalog. Review and architect ran in both orders. The explicit other-plugin control and the collie → prose + review chain also passed. |
| Plugin plus project-local duplicate | 6/6 selected the Collie plugin. |
| CLI only, CLI plus another plugin, plugin plus another CLI package | 12/12 selected Collie across the qualified and prefixed variants. |
| Both installation methods for Collie | All eight selected the plugin. Four selected the older 0.3.1 plugin even though 0.4.0 was installed in the project. |
| Setup status | Both clients identified duplicate installations using the new setup skill in a current plugin beside an older project copy. |

[Per-session provider evidence](measurements/2026-12-24/providers.csv) uses the source of a fresh per-file receipt. Claude returned the receipt. Codex exposed the receipt in successful command output, sometimes without repeating it in the answer. Names in the CSV identify the logical skill across variants. The prefix variant changed both plugin and flat leaf names, for example to collie-review. The design measures source access only. One trial per configuration cannot guarantee future selection. Exclude initial diagnostic runs where nested sandboxing prevented reads.

Two flat packages sharing review used one destination. The last installation won in both orders. With collie-review both copies survived in both orders. The plugin namespace protects separate plugins but cannot restore an overwritten file. Prefer one Collie installation per client. Existing managed rules require an explicit Guided update.

## 2026-12-24 · Prefix all specialists in 0.4.0

Keep collie, collie-help and collie-setup. Give all 22 specialists the same collie- prefix across plugins and the skills CLI. Do not ship short aliases. Refresh Guided explicitly after updating.

In the first [renamed catalog trials](measurements/2026-12-24/renamed.csv), Codex loaded the old project review instead of the current plugin once (21/22 correct overall). Guided now explicitly skips legacy short names. The final run confirmed the intended source in 24/24 sessions, including two new CLI chain tests. Each configuration ran once per client. Keep one installation per client because matching names can still overwrite files.

| Cases per client | Setup | Expected access |
| --- | --- | --- |
| review, architect, other | Two plugins | Collie review, Collie design, explicitly requested other provider |
| flatonly, flat, plugin | CLI alone, CLI with another plugin, plugin with another CLI package | Current Collie review |
| chain, flatchain | Plugin or CLI | Entry point, collie-prose and collie-review |
| dual, upgrade | Current plugin with old CLI or current CLI with old plugin | Current Collie review |
| review, flat with same names | Competing plugin also exposes collie-review | Current Collie review |

Each temporary copy carried a unique receipt. The CSV records logical provider and skill names for both installation types. Claude returned the marker and invoked the skill. Codex exposed the marker in a successful read. This measures access only. Separate Basset runs on unmodified skills passed Guided migration, design review and simulated PR integration on both clients (6/6).

## 2026-12-25 · Clear local edits

Handle one clear, reversible edit directly. Preserve explicit requests and route shared behavior, permissions, compatibility and record identity to the matching skill. Refresh existing managed rules through collie-setup.

In [36 matched runs](../collie/benchmark/opensource/README.md), mean tokens fell 20% on Astra and 44% on Opus. Both clients still read impact guidance for the two larger requests. The comparison covers two small prompts, each repeated three times.

## 2026-12-25 · Standard Claude Code user path

After verifying the global source, read the matching Claude Code skill directly. Stop before editing if the selected skill is unavailable or ambiguous. Preserve the generic template for nonstandard roots. In [48 runs](benchmark/global/README.md), mean Opus tokens fell 32% on two new regression tasks. Detections fell from 14 to 12 of 24 and estimated cost stayed flat. Prefer explicit invocation for a known test-design request.
