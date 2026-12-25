# Engineering capabilities

[Principles](PRINCIPLES.md) guide these decisions. Keep simple cases inside the existing workflow. Promote a specialist when a repeated task benefits from independent guidance.

| Capability | First useful scope | Evidence to collect |
|---|---|---|
| Explain · 0.7 candidate | Trace one example for the reader, with an optional diagram. Keep `collie-prose` for editing text and `collie-docs` for lasting artifacts. | Can a beginner predict what happens with a second input? |
| Test design · 0.7 candidate `collie-test` | Choose meaningful cases and improve weak tests. Keep `collie-verify` focused on whether evidence supports a claim. | Compare detection of real faults against clean controls, including mixed records and boundary values. |
| Requirements · proposed `collie-spec` | Turn ambiguous product requests into examples and acceptance criteria before implementation. | Does a fresh implementer deliver the intended behavior with fewer avoidable questions? |
| Security · proposed `collie-security` | Review authorization, data handling and trust boundaries. Keep basic protections in development from day one. | Check permitted and denied cases in isolated fixtures and track false alarms. |
| Performance · proposed `collie-performance` | Reproduce a measured bottleneck, compare alternatives and preserve behavior. | Repeat the same workload and report dispersion, correctness and resource cost. |

Keep proposed names out of installation instructions and routing until the skills exist. Test each addition against its closest neighbor, including a small task where the specialist would add no value.
