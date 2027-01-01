---
name: collie-frontend
description: Shape the visual hierarchy, design system and navigation of a landing page or browser app. Use with collie-dev for UI implementation. Skip copy-only edits and changes to data logic.
---

# Visual design and navigation

For implementation, load `collie-dev` first if absent. Reuse its decisions. If a form updates a selected record, confirm `collie-verify` is loaded before editing. Check the target and a neighboring record after reload.

Identify the first thing someone needs to notice, the next action and how they return. Inspect existing screens and styles when available. Preserve the product’s identity. Use scale, alignment, spacing and contrast to separate the primary decision from supporting detail. Reserve strong accents for signals users need to distinguish. Pair color with text or shape.

Reuse the project’s components and semantic tokens. If a treatment repeats, define it once and apply it across views. Check default, selected, focused, disabled and error states where relevant. Avoid building a new library for one screen.

Starting from scratch, choose a visual idea grounded in the content. Define a small set of type sizes, spacing and colors for recurring roles. On a landing page, show the offer and the facts needed to decide near the primary action. In an app, keep repeated controls and status cues consistent across views.

Walk the journey with real content. Follow a selection through filtering, empty results and recovery. Keep context visible or explain why it changed. Make the next action reachable by keyboard and touch.

Inspect the rendered result at phone and desktop sizes. Compare what draws attention first, where text wraps and which actions disappear. At 320 CSS pixels, try 200% root text. Confirm the text actually grows. Prefer relative sizes, allow headers and actions to wrap, and check long words, details and dialogs. Compare document width with the viewport and inspect individual controls for clipping. Preserve readable type and content when fixing overflow. Try supported themes. Fix the most consequential mismatch and check again. Distinguish visual observations from DOM checks.

After a visible change, use `collie-docs` to check documentation images that show the changed part, including shared navigation and counters.
