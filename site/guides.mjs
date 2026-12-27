const projects = [
  {
    id: 'explain', title: 'Understand a code path',
    prompt: 'Collie-explain, in tasks.mjs, why does a limit of zero still show open tasks? Use Read, Shop (done) and Walk in a small diagram. Leave the files unchanged.',
    check: 'What changes if I set the limit to one? Show just the titles I would get.',
    result: 'The code treats zero as if there were no limit. It uses the length of the whole list and leaves out the finished tasks afterwards.',
  },
  {
    id: 'export', title: 'Grow a CSV export',
    prompt: 'Collie, build a small command-line tool that exports tasks as CSV. Include a sample, a start command and a test.',
    check: 'A partner imports the CSV nightly. Add a team filter. Check that the columns stay in the same order, even when no rows match.',
    result: 'The partner needs the columns in the same order. Keep the original header as a sample and compare it with a filtered and an empty export.',
  },
  {
    id: 'worktrees', title: 'Find the right worktree',
    prompt: 'Collie, build a terminal dashboard for my Git worktrees. Show each branch, local changes and pull request status. Let me jump to a folder. Keep it useful offline.',
    check: 'Try a folder with spaces and a file Git hasn’t seen yet. Disconnect GitHub. Can I still pick that folder and see the change?',
    result: 'Without GitHub, the dashboard still showed the changed file and marked the pull request as unknown. Jumping to the folder “next build” worked too, despite the space.',
  },
  {
    id: 'packages', title: 'Compare dependencies',
    prompt: 'Collie, compare two Git commits. Flag new packages, major version jumps and postinstall scripts in package.json and the lockfile. Read files only. Never run package scripts.',
    check: 'Show me a test with a package moving from 1.9 to 2.0 and another moving from 1.9 to 1.10. Which one triggers a major update warning?',
    result: 'It warned about 1.9 → 2.0 and not about 1.9 → 1.10, which is right. But it missed a change in the lockfile when another package already used 2.0. Ask it to compare every place in the dependency tree.',
  },
  {
    id: 'inspector', title: 'Trace a tool call',
    prompt: 'Collie, build a local inspector between a client and a local HTTP tool server I can choose. Save calls in SQLite and show requests, timing and errors live in a browser. Let me replay one harmless call. Use synthetic data only.',
    check: 'Send one harmless request that fails. Replay it once. Show both records after a restart and confirm the original is unchanged.',
    result: 'After the replay there were two linked records, and both were still there after a restart. One thing went wrong: a response with the wrong ID wasn’t noticed.',
  },
  {
    id: 'filament', title: 'Keep a 3D print log',
    prompt: 'Collie, build a small print log. Connect each test print to a model, a filament spool and a print profile. I want to compare notes from two prints of the same model.',
    check: 'Log two prints with different spools. Reload the page. Show me which spool and notes belong to each print.',
    result: 'Both prints kept their own notes after a reload. The log is only stored in that browser, so export a backup before you change to another device.',
  },
];

const demo = `<div class="demo">
  <div class="pills" role="group" aria-label="Limit"><strong>Try a limit:</strong>
    <button type="button" aria-pressed="true" data-limit="0">0</button><button type="button" aria-pressed="false" data-limit="1">1</button>
  </div>
  <dl aria-live="polite">
    <div><dt>Tasks</dt><dd>Read, <s>Shop</s>, Walk</dd></div>
    <div><dt>Limit it uses</dt><dd id="count">3</dd></div>
    <div><dt>What you get</dt><dd id="titles">Read, Walk</dd></div>
  </dl>
  <p>Shop is done, so the function leaves it out before it applies the limit.</p>
</div>`;

const benchmark = `<details class="evidence"><summary>What came out when we measured this one?</summary>
  <p class="answer">Eight versions of this project went through five changes each. Astra and Opus tried Collie 0.6, a preview of 0.7, pstack and no skills. Every version passed all 71 checks. Without skills they used the fewest tokens.</p>
  <p class="answer">We then built eight mistakes into the code. All eight test suites caught seven of them and missed the same one: two different pairs of team and ID that end up with the same key. It’s one project, so it doesn’t tell you which one is better in general.</p>
  <p class="answer"><a href="https://github.com/lorenzh/collie/tree/main/evals/development/collie/benchmark/evolution">Prompts, times and costs</a></p>
  <p class="answer">In a <a href="https://github.com/lorenzh/collie/tree/main/evals/development/collie/benchmark/opensource">second test</a>, every variant caught all six key mistakes when the prompt asked for them. With an open prompt, five of six runs missed the three that were left.</p>
</details>`;

export function guides(copyButton) {
  const request = (title, text, project) => `<article class="example"><h3>${title}</h3><blockquote>${text}</blockquote>
      ${copyButton('Copy the prompt: ' + project + ', ' + title.toLowerCase())}</article>`;
  const heading = { export: 'What to watch', explain: 'Why zero shows tasks' };
  return `<div class="guide-top"><div class="p-wrap"><h1>Build something small.</h1>
      <p>Six projects to try with Collie. Each one has a prompt to start with and a second one to check the result. <a href="../index.html#install">Install Collie</a> first and open a new session in your project folder.</p>
      <ul class="toc">${projects.map(p => `<li><a href="#${p.id}">${p.title}</a></li>`).join('')}<li><a href="#next">When it doesn’t go as planned</a></li></ul></div></div>
    ${projects.map(p => `<section id="${p.id}" class="p-wrap section lesson"><h2>${p.title}</h2>
      ${p.id === 'inspector' ? '<p><strong>Careful:</strong> replaying a call runs the tool again. Use a server you can throw away, one that doesn’t change anything elsewhere.</p>' : ''}
      ${p.id === 'explain' ? '<p class="text">Save the <a href="https://github.com/lorenzh/collie/blob/main/evals/development/collie-explain/fixtures/tasks.mjs">example with the task list</a> in your project. Its function returns the titles of the open tasks.</p>' : ''}
      <div class="examples">${request('Start with this', p.prompt, p.title)}${request('Then check it', p.check, p.title)}</div>
      <div class="came-back"><strong>${heading[p.id] ?? 'What happened in our test'}</strong><p>${p.result}</p></div>
      ${p.id === 'explain' ? demo : p.id === 'export' ? benchmark : ''}</section>`).join('')}
    <section id="next" class="p-wrap section lesson"><h2>When it doesn’t go as planned</h2><div class="questions">
      <details><summary>My project folder is empty</summary><p class="answer">Ask “Start with one working example and a test. Show me how to run both.” If you want rules for the project, <strong>collie-project-setup</strong> can suggest some before it writes them down.</p></details>
      <details><summary>The demo works, but not with my own data</summary><p class="answer">Then the example data is probably built in. Ask “Let me choose the local server. Use the built-in sample server only for tests.”</p></details>
      <details><summary>The plan is too big</summary><p class="answer">Ask “Pick one result I can try today. Show the trade-off and wait before editing.”</p></details>
      <details><summary>I want a second look at it</summary><p class="answer"><strong>collie-review</strong> looks for bugs in a change. <strong>collie-verify</strong> checks one claim and shows you the evidence. Or try “Collie-test, find one silent failure our tests would miss. Add a regression test and run it.”</p></details>
      <details><summary>Which skill did my agent use?</summary><p class="answer">Look at the tool calls in your agent. There should be a call of the skill, or its SKILL.md was read. If your agent doesn’t show that, you can’t be sure.</p></details>
      <details><summary>My agent takes the wrong skill</summary><p class="answer">Maybe Collie is installed twice. <strong>collie-setup</strong> can check that. You can also ask for a skill by its exact name: <strong>collie:collie-review</strong> with the plugin, <strong>collie-review</strong> with <code>npx skills</code>.</p></details>
    </div></section>`;
}
