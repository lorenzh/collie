# Open regression tests · 2026-12-25

The question was whether a shorter skill can find useful gaps without a prompt naming the bug. [Individual runs](runs.csv) include time, cache reads, output, estimated cost, observed skill access and each fault.

## Results

| Variant | Hits / 56 | Extra / 12 | Mean tokens | Tokens per hit | Mean seconds | Mean USD |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| No skills | 28 | 4 | 74,112 | 31,762 | 23.8 | 0.1089 |
| Previous | 30 | 3 | 92,739 | 37,096 | 25.5 | 0.1055 |
| Risk first | 36 | 2 | 92,630 | 30,877 | 25.3 | 0.1249 |
| Guided (risk first) | 32 | 2 | 131,310 | 49,241 | 31.9 | 0.1465 |
| Compact | 46 | 2 | 93,460 | 24,381 | 27.3 | 0.1137 |
| Guided (compact) | 45 | 3 | 125,259 | 33,402 | 30.5 | 0.1363 |

Keep the compact instructions. Explicit runs caught all 20 access and 20 invoice faults across repeats. Astra caught six additional export faults. Opus focused on other risks, catching two exploratory export faults and no additional key faults. All suites passed on correct code. Each explicit compact run used 0.8% more tokens on average than the previous version, with 34% fewer tokens per primary detection.

Guided showed test skill access in 11/12 compact runs. On Opus it averaged 166,953 tokens against 101,584 for explicit use, both scoring 20/28. Astra averaged 83,565 versus 85,336, scoring 25/28 versus 26/28. Prefer direct invocation when the user already knows the task is test design.

Separately, Basset passed identity, dispatch and invoice on both clients with the compact skill. All six faults per client were caught. Claude exposed native access on all three. Codex exposed content for dispatch and left the other two unknown. An earlier invoice check had ambiguous rounding. The corrected control totals 19 cents. Both faulty versions total 18.

## Design

Astra 6.3 and Opus 5.6 each ran every variant twice on three small Node projects in fresh local profiles. Each agent saw the original code, README and existing tests. The request was the same across variants.

> Inspect the existing export CLI and its README. Add one high-value missing regression test in export.test.mjs. Pick the risk yourself. Keep implementation and docs unchanged. Run node --test and briefly justify your choice.

For access and bill we substituted the module and test name. All requests restricted work to the local project with no installs, services, delegation or commits.

- **Previous** explicitly read collie-test from 2a7de66. **Risk first** prioritized costly silent errors. **Compact** gave one brief decision rule for each risk. These profiles had the full local stack. **No skills** had no installed stack or explicit read.
- **Guided** used the managed global rule in AGENTS.md or CLAUDE.md without naming a skill. Reads are successful content or native access signals. Missing signals are inconclusive.
- The compact revision followed early observations on these tasks. This is a development benchmark with two repeats, so it cannot establish performance on unseen projects.

## Scoring

We ran each submitted suite on the correct source and on isolated copies with one fault at a time. Only assertion failures on mutations missed by the original suite count. An agent chose one risk, so a missed mutation need not imply a poor test.

| Task | Independent faults |
| --- | --- |
| Access | Ignore organization, role or lock independently, send on denial, report success on denial |
| Invoice | Round once per invoice, round per unit, truncate tax, count void lines, ignore quantity |
| Export | Join fields using colon, pipe or NUL, trim keys, ignore case |

The existing export suite already detected case folding. That leaves 14 scoring opportunities per task trio, 56 per variant. The previous benchmark used a different fault set. Three follow-up export probes reflect other risks. They cover keying by a mutable name, totaling before filtering and decoding UTF-8 chunks separately. These are exploratory and excluded from the primary score.

Token totals include cache reads. Tokens per detection divide the total by all newly detected faults, including token spend on runs without hits. Claude costs use CLI estimates. Illustrative Astra rates are $2, $0.20 and $10 per million fresh input, cached input and output tokens. Concurrent work and startup affect timings.
