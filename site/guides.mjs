const projects = [
  {
    id: 'explain', title: 'Understand a code path', kind: 'Read only',
    prompt: 'Collie-explain, in tasks.mjs, why does a limit of zero still show open tasks? Use Read, Shop (done) and Walk in a small diagram. Leave the files unchanged.',
    check: 'What changes if I set the limit to one? Show just the titles I would get.',
    result: 'This example treats zero as a missing limit. It uses the full list length before it drops completed tasks.',
  },
  {
    id: 'export', title: 'Grow a CSV export', kind: 'Development',
    prompt: 'Collie, build a small command-line tool that exports tasks as CSV. Include a sample, a start command and a test.',
    check: 'A partner imports the CSV nightly. Add a team filter. Check that the columns stay in the same order, even when no rows match.',
    result: 'The partner relies on the column order. Keep a sample of the original header and compare it with both filtered and empty exports.',
  },
  {
    id: 'worktrees', title: 'Find the right worktree', kind: 'Terminal',
    prompt: 'Collie, build a terminal dashboard for my Git worktrees. Show each branch, local changes and pull request status. Let me jump to a folder. Keep it useful offline.',
    check: 'Try a folder with spaces and a file Git hasn’t seen yet. Disconnect GitHub. Can I still pick that folder and see the change?',
    result: 'With GitHub offline, the dashboard still showed one changed file and marked the pull request as unknown. A shell function switched to “next build”, including the space.',
  },
  {
    id: 'packages', title: 'Compare dependencies', kind: 'Command line',
    prompt: 'Collie, compare two Git commits. Flag new packages, major version jumps and postinstall scripts in package.json and the lockfile. Read files only. Never run package scripts.',
    check: 'Show me a test with a package moving from 1.9 to 2.0 and another moving from 1.9 to 1.10. Which one triggers a major update warning?',
    result: 'The checker flagged 1.9 → 2.0 and ignored 1.9 → 1.10. It missed a lockfile change when another dependency already used 2.0. Ask it to compare each location in the dependency tree.',
  },
  {
    id: 'inspector', title: 'Trace a tool call', kind: 'Local service',
    prompt: 'Collie, build a local inspector between a client and a local HTTP tool server I can choose. Save calls in SQLite and show requests, timing and errors live in a browser. Let me replay one harmless call. Use synthetic data only.',
    check: 'Send one harmless request that fails. Replay it once. Show both records after a restart and confirm the original is unchanged.',
    result: 'One failed call became two linked records after replay. Both survived a restart. The tool failed despite HTTP 200. A mismatched response ID went unnoticed.',
  },
  {
    id: 'filament', title: 'Keep a 3D print log', kind: 'Browser app',
    prompt: 'Collie, build a small print log. Connect each test print to a model, a filament spool and a print profile. I want to compare notes from two prints of the same model.',
    check: 'Log two prints with different spools. Reload the page. Show me which spool and notes belong to each print.',
    result: 'Both cable clips kept their own notes after reload. The log lives in that browser, so export a backup before switching devices.',
  },
];

const demo = `<div class="demo">
  <div class="demo-controls" role="group" aria-label="Task limit"><strong>Try a limit</strong>
    <button aria-pressed="true" data-limit="0">0</button><button aria-pressed="false" data-limit="1">1</button>
  </div>
  <div class="steps" aria-live="polite">
    <div><small>Input</small>Read, <s>Shop</s>, Walk</div><span aria-hidden="true">→</span>
    <div><small>Effective limit</small><b id="count">3</b></div><span aria-hidden="true">→</span>
    <div><small>Returned titles</small><b id="titles">Read, Walk</b></div>
  </div>
  <p>Shop is complete. The function filters it out before applying the limit.</p>
</div>`;

const benchmark = `<details class="evidence"><summary>How did Collie perform in the benchmark?</summary>
  <p>Eight projects went through five changes each. Astra and Opus tried Collie 0.6, the 0.7 candidate, pstack and no skills. Each project passed all 71 checks. The no-skills runs used the fewest tokens.</p>
  <p>All eight test suites caught seven of eight simulated faults. Every suite missed a case where two different team and ID pairs could form the same key. This single project cannot establish a general winner.</p>
  <p><a href="https://github.com/lorenzh/collie/tree/main/evals/development/collie/benchmark/evolution">See prompts, timings and costs</a></p>
  <p>In a <a href="https://github.com/lorenzh/collie/tree/main/evals/development/collie/benchmark/opensource">follow-up study</a>, every variant caught all six key errors when asked to test record identity. With an open prompt, five of six runs missed all three remaining errors.</p>
</details>
<a class="textlink" href="https://github.com/lorenzh/collie/blob/main/PRINCIPLES.md">Read the engineering principles ↗</a>`;

export function guides(icon) {
  function request(title, text) {
    return `<article><h3>${title}</h3><blockquote>${text}</blockquote>
      <button class="copy example" aria-label="Copy ${title.toLowerCase()}">${icon('copy')} Copy</button></article>`;
  }
  return `<div class="wrap handbook">
    <section class="start"><div><div class="eyebrow">Collie guides</div>
      <h1>Build simply.<br><em>Grow deliberately<b>.</b></em></h1>
      <p>Start with one question or a small working feature. Add checks as more people rely on it.</p></div>
      <div class="first"><h2>Start in your project</h2>
      <ol><li><a href="../index.html#install">Install Collie</a> as a plugin or with the skills CLI. Open a fresh session in your project folder.</li>
      <li>Start a request with <strong>Collie</strong>. Your agent can choose the specialists for you.</li>
      <li>Want automatic help? Ask “Collie-setup, preview Guided for this project.” If the preview fits, ask Collie to enable it. Shared rules affect teammates.</li></ol></div>
    </section>
    <div class="lessons"><aside><div class="eyebrow">Choose a guide</div>
      ${projects.map((p,i)=>`<a href="#${p.id}"><span>0${i+1}</span> ${p.title}</a>`).join('')}
      <a href="#next">When to step in ${icon('down')}</a></aside>
    <div>${projects.map((p,i)=>`<section id="${p.id}" class="lesson">
      <div class="eyebrow">0${i+1} &nbsp; / &nbsp; ${p.kind}</div><h2>${p.title}</h2>
      ${p.id === 'inspector' ? '<p class="safety">Replay runs the tool again. Use a disposable server with no external side effects.</p>' : ''}
      ${p.id === 'explain' ? '<p>Open the <a href="https://github.com/lorenzh/collie/blob/main/evals/development/collie-explain/fixtures/tasks.mjs">task list example</a> in your project. The function returns the titles of open tasks.</p>' : ''}
      ${request('First request',p.prompt)}
      ${request('Follow-up check',p.check)}
      <div class="outcome"><strong>${p.id === 'export' ? 'What to protect' : p.id === 'explain' ? 'Why zero shows tasks' : 'In our test'}</strong><p>${p.result}</p></div>
      ${p.id === 'explain' ? demo : p.id === 'export' ? benchmark : ''}</section>`).join('')}
    <section id="next" class="lesson"><h2>When to step in</h2>
      <details open><summary>My project folder is empty</summary><p>“Start with one working example and a test. Show me how to run both.” For shared conventions, ask <strong>collie-project-setup</strong> to propose a short project guide before writing it.</p></details>
      <details><summary>The demo works, but I need my own data</summary><p>Separate the feature from the test. “Let me choose the local server. Use the built-in sample server only for tests.”</p></details>
      <details><summary>The plan feels too big</summary><p>“Pick one result I can try today. Show the trade-off and wait before editing.”</p></details>
      <details><summary>I want a second look</summary><p>Ask <strong>collie-review</strong> to find defects in a change. Ask <strong>collie-verify</strong> to test one claim and show the evidence. Try “<strong>Collie-test</strong>, find one silent failure our tests would miss. Add a regression test and run it.”</p></details>
      <details><summary>How can I tell which skill ran?</summary><p>Open your agent’s tool history. Look for a completed skill invocation or a successful read of the matching SKILL.md. If the client hides these events, activation remains uncertain. Check the result separately.</p></details>
      <details><summary>My agent picked the wrong skill</summary><p>Ask <strong>collie-setup</strong> to check for duplicate installations. If your client shows plugin names, use the exact one it lists, such as <strong>collie:collie-review</strong>. With the skills CLI, use <strong>collie-review</strong>.</p></details>
      <a class="textlink" href="../index.html#skills">${icon('book')} Browse all skills</a>
    </section></div></div></div>`;
}
