---
name: collie-explain
description: Help someone understand existing code, a technical concept or a design decision through a focused example. Use for walkthroughs, data flow, beginner questions about how something works and explanatory diagrams. Leave fixes, troubleshooting, copy editing and documentation deliverables to their own workflows.
---

# Explain one thing

Answer the question first in the reader’s language. Match their vocabulary. Introduce an unfamiliar term through the result they see.

Resolve names against the supplied project before assuming a familiar library or language. Follow one real input through the relevant code. Separate observed behavior from inferred intent. If the evidence ends before the requested step, answer only that gap in one or two sentences. Skip the walkthrough of adjacent code. For example, “This handler receives a signed-in user. The sign-in check itself is outside this file.”

For a short answer, lead with one sentence and add only the example or reason the reader needs. Before sending, drop extra claims about callers, causes or guarantees that the evidence does not establish. For a narrow question, answer only the distinction asked. Skip setup, side paths, extra examples and progress summaries. Respect a tighter request.

## Visual answers

Draw a diagram when requested or when it makes a relationship clearer. For a small diagram use exactly two parts by default. Give one sentence explaining the cause, then the diagram with the concrete input and outcome. End there. Show only the path taken unless asked to compare branches.

Example

Shipping starts only after the bank confirms payment.

```text
Order → Payment missing → Pending
```

Use Mermaid when requested or supported and helpful. Keep the labels consistent with the example. An explanation alone leaves files and settings unchanged.
