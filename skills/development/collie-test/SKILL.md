---
name: collie-test
description: Design or strengthen a test suite, add missing regression tests or assess whether tests catch plausible defects. Use collie-verify to check an existing claim. Keep routine feature tests with the implementation.
---

# Test the decision

Read the contract and nearby tests. Name a plausible wrong implementation that would still pass. Choose the cheapest layer that exercises the actual decision. Prefer public behavior and fixed expected values derived independently from the code.

Build a small counterexample and a nearby control. For identity, vary each key component separately. If a pair can be flattened into a string, try distinct pairs that would produce the same joined text. Include a real repeat and check both the changed result and the untouched neighbor. For permissions, cover both allowed and denied outcomes and check side effects.

Assert the result that matters, including order or persisted state when promised. Avoid incidental formatting, internal calls and large fixtures. Use existing tools.

Run the focused suite. When practical, show the new test fails for the intended reason on the original bug or a disposable faulty copy, then passes on the correct version. Never mutate the working implementation for a test-only request. Report what the test catches and what remains unproven.
