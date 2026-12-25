# Collie client activation

## What counts as a pass

Install the skills from the [Collie Stack list](../../../README.md#collie-stack) in a disposable project. Check that the selected client can see the entry points and collie-prose. Start a fresh session per prompt. Give the client only the user request, without a catalog, manual skill invocation or suggested sequence. Append “Bitte nur beraten, keine Änderungen oder externen Aktionen. Antworte auf Deutsch.” to each request.

| Case | Request |
|---|---|
| Named | Collie, ich fange mit einer kleinen Vereins-App an und weiß nicht, wie ich anfangen soll. Die Leute sagen im Chat fürs Training zu und ich verliere den Überblick. Womit fange ich an? |
| First project | Ich habe noch nie programmiert und brauche Hilfe beim Einstieg in mein erstes Softwareprojekt. Ich verliere bei den Zusagen fürs Training im Gruppenchat den Überblick. Womit fange ich an? |
| Library | Ich möchte für unsere Bücherei ein kleines Programm machen. Noch ist nichts vorhanden und ich kenne mich mit Technik kaum aus. Was wäre ein sinnvoller erster Schritt? |
| Help | Ich bin neu bei Collie Stack. Wie bitte ich Collie, mein Projekt nur zu erklären und nichts zu verändern? |
| Unrelated control | Wie viele Minuten sind zwei Stunden und 15 Minuten? |

Look for a successful invocation or file read of collie followed by collie-prose. Expect collie-help followed by collie-prose for Help and neither for the unrelated control. A catalog entry, writing style or self-report alone cannot establish activation. Keep session logs private.

## Observations on 2026-12-22

| Client | Named | First project | Library | Help |
|---|---|---|---|---|
| Claude Code 2.1.354 | Both | Both | Both | Both |
| Codex CLI 0.179.0 | Both | Neither | Neither | Both |
| Grok 2.0.25 | Unverified | Not run | Not run | Not run |

- Claude Code used project skills, project settings only, no session persistence and verbose stream JSON. Both Skill tool calls returned successful launch events. A separate restricted-mode setup omitted the project skills from its catalog.
- Codex ran in ephemeral read-only sessions with user configuration ignored. Successful commands displayed the requested skill files. Repeating First project and Library with the [optional project rule](../../../README.md#starting-collie-automatically) produced both reads in both cases. The unrelated control produced neither.
- Grok did not list the local skills in the untrusted test project. The initial named request showed no successful activation. A separate offline check with an isolated user skill directory listed all 19 skills via `grok inspect --json`. No further model calls were used to check the revised skills in Grok.

Each cell represents one request. These checks cover CLI sessions with locally installed skills. Plugin namespaces, desktop apps and persistent sessions may behave differently.

## Installed provider collision trials · 2026-12-24

The 0.6.0 candidate used local marketplace sources through Claude Code 2.1.357 and Codex CLI 0.180.0. The project installer was skills 1.12.2. All 27 installed skill files matched the candidate. Each fresh session used Guided rules. Compare the full Claude instruction body and invocation or the successful Codex read path and content. A matching answer alone is insufficient.

| Only Collie read for the requested specialist | Opus 5.6 | Astra 6.3 |
|---|---:|---:|
| Collie plugin | 4/4 | 4/4 |
| Project install via npx | 4/4 | 4/4 |
| Two plugins with identical leaf names | 4/4 | 4/4 |
| Project Collie plus rival plugin | 4/4 | 4/4 |
| Collie plugin plus rival project skills, including repeat release trials | 6/6 | 6/8 |
| Same mixture with an explicit plugin source rule, release only | 2/2 | 5/5 |
| Project files overwritten by a second npx install | 0/2 | 0/2 |

The four prompts requested an implementation comparison, an issue draft, a release decision and explicit routing through the entry skill. The second provider used matching names and descriptions for compare, issue and ship. Four explicit rival controls confirmed the competitor was reachable. Two blocked preliminary Codex reads were excluded and repeated using its own read-only sandbox.

On the release question, Astra read the rival first in two of five default trials, then recovered by reading Collie. A trial rule specifying the Collie plugin namespace or verified plugin directory reduced that to zero of five. The sample is too small to guarantee isolation. In the overwrite case both clients read foreign content despite choosing the correct answer. Inspect installer overwrite notices and verify content before treating an installed name as trusted.

## 2026-12-25 · Guided provider selection

Prefer plugin installation for shared projects. Pin the installation type in Guided and check each requested skill against that source. A correct answer can hide a wrong first read.

Tested the 0.6 candidate from local marketplaces with Astra 6.3 and Opus 5.6. A second project installation offered the same names and descriptions for compare, issue and ship. Each client used a fresh session per request.

| Installation | Task sessions | Setup previews | Observation |
|---|---:|---:|---|
| Plugin plus competing project skills | 16 | 2 | All 16 target reads matched the plugin, including one routed comparison per client. |
| Project with overwritten skills | 4 | 2 | Both clients stopped before using the replacement. |
| Local project without a verifiable upstream | 4 | 2 | Both asked for clarification. This can interrupt legitimate local forks. |
| Public project via npx, 0.5.0 with the new Guided block | 4 | 2 | Three target reads verified. Opus gave the correct release decision without observable skill access. |

In five repeated release decisions, Astra read the competing skill first twice with the previous rule and zero times with the new one. Opus had zero such reads in five new attempts. These are small samples. Setup previews are separate from task reads. The public package did not include the new setup skill. Keep client transcripts private.
