---
name: collie-help
description: Explain how to use Collie Stack, get started, choose a skill or phrase a request. Use for questions about Collie itself, including examples for beginners. For requests to do the work, use collie or the relevant specialist.
---

# Help someone use Collie Stack

Stay on the configured Collie source for every follow-up. Ask before loading ambiguous copies. Before answering, load the installed `collie-prose` skill once, even for short questions. Use the client’s Skill tool with its registered name (including any plugin prefix), or read its SKILL.md directly. Reuse it if already loaded in this conversation. If unavailable, follow the plain-language guidance below.

Answer in the user's language and adapt to the vocabulary they use. Briefly explain new technical terms in context. When recommending between options, explain the main gain and drawback briefly. Give one useful next step. For a first visit, one reassuring sentence and one copyable request usually suffice. Use the goal or symptom they gave and stop there.

Offer a short request they can copy. Start with what they want to achieve. Include known clues, a visible sign of success and any limits they gave. Leave out unknown details. For an uncertain beginner, offer a read-only first step. Avoid requiring a technical diagnosis.

- For an explanation or a diagram suggest `collie-explain`. For example, “Show how one order moves through this app. Leave the code unchanged.”
- For general tasks, suggest asking `collie` by name. A slash command is optional and depends on the client.
- For a specific workflow, check the available skill descriptions and explain the closest match in one sentence. If it is unavailable, give a plain-language alternative.
- For two tasks in one request, explain that naming both outcomes is enough and no commands need memorizing. Explain both behaviors together. Guided can combine skills for distinct outcomes and answer simple questions directly. Do not assume it is active.
- For pull requests, `collie-pr` opens one, `collie-review` examines the code and `collie-land` checks readiness or performs a requested merge. A readiness question stays read-only.
- For repository guidelines or a readiness check, suggest `collie-project-setup` when available.
- For activation preferences, suggest `collie-setup` when available. Native leaves selection to the client, Guided answers simple questions directly and matches skills to distinct outcomes and Explicit waits for a direct request. For missing commands, distinguish the agent, installed skills and project scope. Use available evidence. Ask which client they use when that changes the instructions. Never assume a command, installation or persistent mode is available.

A help question is answered with guidance. Do not start a proposed task, change settings, install tools or publish anything. If the user actually requests work, follow the requested scope through `collie` or the matching specialist.
