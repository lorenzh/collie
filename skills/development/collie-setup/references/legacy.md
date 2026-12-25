# Previous activation rules

Recognize only these exact blocks for an explicit switch or removal. Report the first seven as previous Guided and the others as legacy automatic activation on a status check. Do not install them in new projects.

```markdown
<!-- collie-setup:start -->
Use only the project installation of lorenzh/collie for Collie tasks and follow-ups. Resolve skills from the same verified project root. Check source metadata before reading a matching name. If the source conflicts or is unclear, stop and ask. Never substitute plugin or global copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For software tasks, read the matching skill for each distinct outcome. When the request supplies all the facts, load only that skill. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
This project uses the Collie plugin from lorenzh-collie. Resolve every Collie skill and follow-up through the collie: namespace or its verified plugin directory. Never read project-local or other providers’ copies as a fallback. If the configured provider is missing or ambiguous, ask before loading.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For software tasks, read the matching skill for each distinct outcome. When the request supplies all the facts, load only that skill. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
Use only the global installation of lorenzh/collie for Collie tasks and follow-ups. Resolve skills from the same verified user skill root. If the source conflicts or is unclear, stop and ask before reading. Never substitute plugin or project copies.
Use collie for unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For software tasks, read the matching skill for each distinct outcome. When the request supplies all the facts, load only that skill. Reuse earlier results.
Before changing this rule, consult collie-setup from the selected source. Preserve custom instructions.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
Honor explicit plugin choices. For Collie tasks, including follow-up skills, use registered names from one Collie installation (plugin: collie:collie-review, collie:collie-prose, standalone: collie-review, collie-prose) or verified SKILL.md paths. Use only collie- prefixed specialists. Skip legacy short names and other providers. If the source is unclear, ask. Use collie for first projects or unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For other software work, read the matching installed Collie skill for each distinct outcome, even in a short request. When the request supplies all the facts, load only that skill and answer without exploring the workspace. Reuse each result in the next step. Skip routine substeps and unrelated skills.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
Honor named skills. Use collie for first projects or unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For other software work, read the matching installed Collie skill for each distinct outcome, even in a short request. When the request supplies all the facts, load only that skill and answer without exploring the workspace. Reuse each result in the next step. Skip routine substeps and unrelated skills.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
Honor named skills. Use collie for first projects or unclear development goals and collie-help for stack questions. Answer simple standalone questions directly. For other software work, read the matching installed Collie skill for each distinct outcome, even in a short request. When combining skills, use the first result as input to the next. Skip routine substeps and unrelated skills.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
For software tasks, check the installed Collie skills before answering. Read the one that directly matches the request, even if the user does not name it. Use collie for app ideas or unclear development tasks and collie-help for questions about the stack. Skip unrelated requests.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
For a new software project, an app idea or an unclear development task, read the installed collie skill before answering, even if the user does not name it. For questions about using Collie, read collie-help instead. Skip this rule for unrelated requests.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

```markdown
<!-- collie-setup:start -->
For a new software project, an app idea or an unclear development task, read the installed collie skill before answering, even if the user does not name it. For questions about using Collie, read collie-help instead. Skip this rule for unrelated requests.
<!-- collie-setup:end -->
```
