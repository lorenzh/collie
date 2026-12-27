export const groups = [
  [
    "Start",
    [
      ["collie", "Say what you want to do. It picks the next step."],
      ["collie-help", "Find out how to ask for something."],
      ["collie-setup", "Let Collie start by itself, or turn that off again."],
      ["collie-project-setup", "Get a project ready for coding agents."],
    ],
  ],
  [
    "Plan",
    [
      ["collie-assess", "Find out whether an idea is worth the work."],
      ["collie-issue", "Turn a rough idea or a bug into an issue you can test."],
      ["collie-triage", "Check whether an issue is still valid, a duplicate or urgent."],
      ["collie-roadmap", "Decide what to work on next."],
    ],
  ],
  [
    "Build",
    [
      ["collie-explain", "Follow one example through the code, with a diagram if it helps."],
      ["collie-dev", "Make a change and check what could break."],
      ["collie-frontend", "Design a page or an app and check it on phones and desktops."],
      [
        "collie-architect",
        "Compare designs before you build one.",
      ],
      ["collie-impact", "Find out what a change affects."],
      ["collie-compare", "Compare two implementations against the same requirements."],
      ["collie-orchestrate", "Split a big task into parts, if that saves time."],
      [
        "collie-worktrees",
        "Give parallel changes their own Git worktree.",
      ],
      ["collie-debug", "Reproduce a bug and find its cause."],
    ],
  ],
  [
    "Improve",
    [
      ["collie-audit", "Look over a whole project without changing it."],
      ["collie-refactor", "Restructure code without changing what it does."],
      ["collie-simplify", "Make code simpler without changing what it does."],
      ["collie-review", "Find bugs in a change before it gets merged."],
      ["collie-test", "Write tests that catch the mistakes that are likely."],
      ["collie-verify", "Check whether something really works like somebody says."],
    ],
  ],
  [
    "Deliver",
    [
      [
        "collie-prose",
        "Get answers that are easy to understand.",
      ],
      ["collie-docs", "Write a guide and check its examples."],
      ["collie-commit", "Write a commit message or make the commit."],
      ["collie-pr", "Write, open or update a pull request."],
      ["collie-land", "Check whether a pull request can be merged, and merge it if you say so."],
      ["collie-ship", "Prepare a release and check what reached users."],
    ],
  ],
];

export const commands = [
  [
    "Claude Code",
    "/plugin marketplace add lorenzh/collie\n/plugin install collie@lorenzh-collie",
    "Enter the lines one after the other in Claude Code. Then run /reload-plugins.",
  ],
  [
    "Codex",
    "codex plugin marketplace add lorenzh/collie\ncodex plugin add collie@lorenzh-collie",
    "Run both commands in your terminal, then start a new Codex session.",
  ],
  [
    "npx skills",
    "npx skills add lorenzh/collie --skill '*'",
    "Run this in your project folder. If it warns you about overwriting a file, look at that file first.",
  ],
];

// The results come from runs on these projects.
export const examples = [
  {
    label: "Start a new feature",
    prompt:
      "Collie, we want to notify customers when their order ships. Find the right place to trigger the notification and plan a first implementation that avoids duplicates on retries.",
    project: "Vendure",
    about: "a framework for online shops",
    result:
      "One email per parcel, or one for the whole order? Decide that first. It determines which ID prevents duplicates.",
  },
  {
    label: "Decide what comes next",
    prompt:
      "Collie, review our open issues. Which three would help users most relative to the effort involved? Suggest an order based on dependencies and explain what you would defer.",
    project: "python-dotenv",
    about: "a Python package for .env files",
    result:
      "Start with issue #776. There’s already a fix waiting for review. Check that one before you write another.",
  },
  {
    label: "Check a release",
    prompt:
      "Collie, review the changes since our last release. Which workflows could break? Check the tests and documentation, then tell me what still blocks the release. Do not publish anything.",
    project: "python-dotenv",
    about: "a Python package for .env files",
    result:
      "Not yet. The local tests passed, but the Windows checks and the release notes still need work.",
  },
];
