export const groups = [
  [
    "Start",
    [
      ["collie", "Describe your goal and let Collie choose the next step."],
      ["collie-help", "Find the right words for your first request."],
      ["collie-setup", "Preview, enable or remove automatic activation."],
      ["collie-project-setup", "Check project guidelines, tools and test commands."],
    ],
  ],
  [
    "Plan",
    [
      ["collie-assess", "Weigh the benefit of an idea against its cost."],
      ["collie-issue", "Turn a problem into a task with a testable goal."],
      ["collie-triage", "Check reports, spot duplicates and set priorities."],
      ["collie-roadmap", "Order work around dependencies and your release strategy."],
    ],
  ],
  [
    "Build",
    [
      ["collie-explain", "Follow one example through the code with a short explanation or diagram."],
      ["collie-dev", "Implement a focused change and check what could break."],
      ["collie-frontend", "Design a landing page or app and check its navigation on phones and desktops."],
      [
        "collie-architect",
        "Compare designs and decide where a responsibility belongs.",
      ],
      ["collie-impact", "Trace which callers and workflows a change affects."],
      ["collie-compare", "Compare two implementations against the same requirements."],
      ["collie-orchestrate", "Split complex work when independent parts justify it."],
      [
        "collie-worktrees",
        "Keep parallel Git changes in separate working directories.",
      ],
      ["collie-debug", "Reproduce a bug and isolate its cause."],
    ],
  ],
  [
    "Improve",
    [
      ["collie-audit", "Check architecture, conventions and security practices."],
      ["collie-refactor", "Move one responsibility while preserving behavior."],
      ["collie-simplify", "Remove redundant logic and unnecessary state."],
      ["collie-review", "Find regressions and explain their consequences."],
      ["collie-test", "Write tests that catch plausible mistakes, including changes to the wrong record."],
      ["collie-verify", "Test a claim through the interface people actually use."],
    ],
  ],
  [
    "Deliver",
    [
      [
        "collie-prose",
        "Adapt explanations to the reader and introduce technical terms.",
      ],
      ["collie-docs", "Write a guide and check its examples."],
      ["collie-commit", "Describe a change or create a requested local commit."],
      ["collie-pr", "Draft, open or update a pull request."],
      ["collie-land", "Check readiness, merge an approved PR and verify the result."],
      ["collie-ship", "Prepare a release and check what reached users."],
    ],
  ],
];

export const commands = [
  [
    "Claude Code",
    "/plugin marketplace add lorenzh/collie\n/plugin install collie@lorenzh-collie",
    "Enter each line separately in Claude Code. Then run /reload-plugins.",
  ],
  [
    "Codex",
    "codex plugin marketplace add lorenzh/collie\ncodex plugin add collie@lorenzh-collie",
    "Run both commands in your terminal, then start a new Codex session.",
  ],
  [
    "npx skills",
    "npx skills add lorenzh/collie --skill '*'",
    "Run in your project folder. Check overwrite warnings before confirming.",
  ],
];

export const examples = [
  {
    label: "Architecture",
    prompt:
      "Collie, where do dependencies between modules make changes risky? Trace one example through the code. Compare two ways to reduce that risk and recommend a first step.",
    project: "Vendure",
    result:
      "A change to the shipping process could affect stock levels. Test how stock changes when items are reserved, shipped and cancelled before moving any code.",
    skills: ["collie-architect", "collie-audit"],
  },
  {
    label: "Development",
    prompt:
      "Collie, we want to notify customers when their order ships. Find the right place to trigger the notification and plan a first implementation that avoids duplicates on retries.",
    project: "Vendure",
    result:
      "One email per parcel or one for the entire order? That choice determines when to send the email and which ID prevents duplicates on retries.",
    skills: ["collie-dev", "collie-architect"],
  },
  {
    label: "Refactoring",
    prompt:
      "Collie, our cart and checkout calculate discounts separately. Check whether the rules match. Extract only the shared logic and use regression tests to show that totals stay the same.",
    project: "Medusa",
    result:
      "The cart and checkout already display the same totals from the server. Regression tests confirmed that both views show the same amounts.",
    skills: ["collie-refactor"],
  },
  {
    label: "Planning",
    prompt:
      "Collie, review our open issues. Which three would help users most relative to the effort involved? Suggest an order based on dependencies and explain what you would defer.",
    project: "python-dotenv",
    result:
      "Start with issue #776. A fix is already up for review. Check it before writing another one.",
    skills: ["collie-roadmap", "collie-triage"],
  },
  {
    label: "Release",
    prompt:
      "Collie, review the changes since our last release. Which workflows could break? Check the tests and documentation, then tell me what still blocks the release. Do not publish anything.",
    project: "python-dotenv",
    result:
      "Hold the release. The local tests passed, but the Windows checks and release notes still need attention.",
    skills: ["collie-ship"],
  },
];
