export const groups = [
  [
    "Start",
    [
      ["collie", "Describe your goal and let Collie choose the next step."],
      ["collie-help", "Find the right words for your first request."],
      ["collie-setup", "Preview, enable or remove automatic activation."],
      ["project-setup", "Check project guidelines, tools and test commands."],
    ],
  ],
  [
    "Plan",
    [
      ["assess", "Weigh the benefit of an idea against its cost."],
      ["issue", "Turn a problem into a task with a testable goal."],
      ["triage", "Check reports, spot duplicates and set priorities."],
      ["roadmap", "Order work around dependencies and your release strategy."],
    ],
  ],
  [
    "Build",
    [
      ["dev", "Trace existing behavior and implement a focused change."],
      [
        "architect",
        "Compare designs and decide where a responsibility belongs.",
      ],
      ["impact", "Trace which callers and workflows a change affects."],
      ["orchestrate", "Split complex work when independent parts justify it."],
      [
        "worktrees",
        "Keep parallel Git changes in separate working directories.",
      ],
      ["debug", "Reproduce a bug and isolate its cause."],
    ],
  ],
  [
    "Improve",
    [
      ["audit", "Check architecture, conventions and security practices."],
      ["refactor", "Move one responsibility while preserving behavior."],
      ["simplify", "Remove redundant logic and unnecessary state."],
      ["review", "Find regressions and explain their consequences."],
      ["verify", "Test a claim through the interface people actually use."],
    ],
  ],
  [
    "Deliver",
    [
      [
        "prose",
        "Adapt explanations to the reader and introduce technical terms.",
      ],
      ["docs", "Write a guide and check its examples."],
      ["commit", "Describe a change or create a requested local commit."],
      ["pr", "Draft, open or update a pull request."],
      ["ship", "Prepare a release and check what reached users."],
    ],
  ],
];

export const commands = [
  [
    "npx skills",
    "npx skills add lorenzh/collie --skill '*'",
    "Run in your project folder. Choose your agent when prompted.",
  ],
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
];

export const examples = [
  {
    label: "Architecture",
    prompt:
      "Collie, where do dependencies between modules make changes risky? Trace one example through the code. Compare two ways to reduce that risk and recommend a first step.",
    project: "Vendure",
    result:
      "A change to the shipping process could affect stock levels. Test how stock changes when items are reserved, shipped and cancelled before moving any code.",
    skills: ["architect", "audit"],
  },
  {
    label: "Development",
    prompt:
      "Collie, we want to notify customers when their order ships. Find the right place to trigger the notification and plan a first implementation that avoids duplicates on retries.",
    project: "Vendure",
    result:
      "One email per parcel or one for the entire order? That choice determines when to send the email and which ID prevents duplicates on retries.",
    skills: ["dev", "architect"],
  },
  {
    label: "Refactoring",
    prompt:
      "Collie, our cart and checkout calculate discounts separately. Check whether the rules match. Extract only the shared logic and use regression tests to show that totals stay the same.",
    project: "Medusa",
    result:
      "The cart and checkout already display the same totals from the server. Regression tests confirmed that both views show the same amounts.",
    skills: ["refactor"],
  },
  {
    label: "Planning",
    prompt:
      "Collie, review our open issues. Which three would help users most relative to the effort involved? Suggest an order based on dependencies and explain what you would defer.",
    project: "python-dotenv",
    result:
      "Start with issue #776. A fix is already up for review. Check it before writing another one.",
    skills: ["roadmap", "triage"],
  },
  {
    label: "Release",
    prompt:
      "Collie, review the changes since our last release. Which workflows could break? Check the tests and documentation, then tell me what still blocks the release. Do not publish anything.",
    project: "python-dotenv",
    result:
      "Hold the release. The local tests passed, but the Windows checks and release notes still need attention.",
    skills: ["ship"],
  },
];
