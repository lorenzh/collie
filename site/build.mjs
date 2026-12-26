import { guides } from './guides.mjs';
import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync } from 'node:fs';
import { groups, commands, examples } from './catalog.mjs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const repo = 'https://github.com/lorenzh/collie';
const site = 'https://collie.losoft.dev/';
const version = JSON.parse(readFileSync('../package.json')).version;
const paths = new Map([...readFileSync('../README.md', 'utf8').matchAll(/^\| [a-z-]+ \| \[([a-z-]+)\]\((skills\/[^)]+)\)/gm)].map(m => [m[1], m[2]]));
const ids = groups.flatMap(g => g[1].map(x => x[0]));
if (ids.length !== paths.size || new Set(ids).size !== ids.length) throw Error('Skill index mismatch');
for (const name of ids) if (!paths.has(name) || !existsSync('../' + paths.get(name))) throw Error(name);
const symbols = {
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  link: '<path d="M6 18 18 6M6 6h12v12"/>',
  book: '<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 6v15"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H4a1 1 0 0 0-1 1v11h2"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  github:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.55v-2.14c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.12-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.42.36.78 1.06.78 2.14v3.15c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .7Z"/>'
};
const icon = n => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${symbols[n]}</svg>`;
const html = (guide = false) => {
  const base = guide ? '../' : '';
  const home = guide ? '../index.html' : '';
  const canonical = site + (guide ? 'guides/' : '');
  const title = guide ? 'Collie guides — Build simply. Grow deliberately.' : 'Collie — Your coding companion';
  const brand = `<a class="brand" href="${home}#top"><img width="46" height="46" src="${base}mark.svg" alt="">Collie</a>`;
  const labels = [['Install','install'], ['Docs','docs'], ['Skills','skills']];
  const info = guide ? 'Understand existing code, build a small project and check that later changes keep it working.' : 'Build software you can understand, trust and extend. Collie brings ' + ids.length + ' open-source skills to Claude Code, Codex and other coding agents.';
  const copy = 'Copy';
  const prompts = examples.map(({label, prompt, project, result, skills}) => {
    const links = skills.map(name => {
      if (!paths.has(name)) throw Error('Unknown example skill ' + name);
      return `<a href="${repo}/blob/main/${paths.get(name)}">${name}</a>`;
    });
    return `<article><h3>${label}</h3>
      <blockquote>${prompt}</blockquote>
      <button class="copy example">${icon('copy')}<span>Copy example</span></button>
      <div class="outcome">
        <strong>Test result · ${project}</strong>
        <p>${result}</p>
      </div>
      <div class="flow"><span>Related skills</span>${links.join('')}</div></article>`;
  });
  const topics = [
    ['How do I start?', 'Choose one installation method above. Open your project in a new agent session and start with “Collie”. If you are unsure, ask “Collie-help, how do I ask for an explanation without changing files?”'],
    ['What is a skill?', 'A skill is a set of instructions your coding agent can read for one task. Collie picks a starting point and brings in specialists when useful. You can also name a skill directly, such as “collie-audit” for a read-only assessment.'],
    ['Can Collie start automatically?', 'Ask “Collie-setup, preview automatic activation for this project.” Review the proposed rule in CLAUDE.md or AGENTS.md. If it looks right, ask Collie-setup to enable it. Shared project rules also affect teammates.'],
    ['How can I keep changes small?', 'Ask for a plan first. Try “Find one maintainability problem in the checkout flow. Explain the tradeoff and wait before editing.” For parallel work, ask collie-project-setup about Git worktrees. Each worktree keeps a separate copy of the files.'],
    ['What changed in 0.7?', 'Ask collie-explain to trace one example or draw a diagram. Use collie-test to find missing regression cases. Guided handles clear local edits directly and calls in specialists for riskier changes.'],
    ['When does Collie do more work?', 'A local export may need just a sample file and a test. Once a partner imports it, changing column order can break their importer. Collie checks the existing format before changing it.'],
    ['What if the skills are missing?', 'Restart the session in the project where you installed Collie. Check the plugin list or run npx skills list in the project folder. Use one installation method per client. Remove duplicates only after saving local changes.'],
    ['How do I update or disable Collie?', 'For a skills CLI install, run npx skills update. For a plugin, refresh its marketplace and update Collie in the client. Before uninstalling, ask collie-setup to remove only its unchanged activation block. Check the diff if you customized it.']
  ];
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${info}"><meta name="theme-color" content="#fcf9ef">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:url" content="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${info}">
<meta property="og:image" content="${site}social-preview.png"><meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1280"><meta property="og:image:height" content="640">
<meta property="og:image:alt" content="Collie, your coding companion, with a border collie in the hills.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${info}">
<meta name="twitter:image" content="${site}social-preview.png"><meta name="twitter:image:alt" content="Collie, your coding companion, with a border collie in the hills.">
<link rel="icon" href="${base}mark.svg">
<link rel="stylesheet" href="${base}style.css"><script defer src="${base}app.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>
<header class="wrap">${brand}
<nav id="links">${labels.map(([label,anchor])=>`<a href="${home}#${anchor}">${label}</a>`).join('')}<a href="${base}guides/index.html"${guide?' aria-current="page"':''}>Guides</a></nav>
<div class="tools">
<a class="github" href="${repo}" aria-label="GitHub">${icon('github')}<span>GitHub</span>${icon('link')}</a>
<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="links">${icon('menu')}</button></div></header>
<main id="main">${guide ? guides(icon) : `
<section class="hero wrap"><div class="intro">
<a class="version" href="${repo}/releases/tag/v${version}"><span></span>Open source <i>/</i> v${version}</a>
<h1>Your coding<br><em>companion<b>.</b></em></h1>
<p>${info}</p><div class="actions"><a class="primary" href="#install">Get started ${icon('down')}</a>
<a class="textlink" href="#docs">${icon('book')} Read the docs</a></div>
</div><img class="art" src="hills.svg" alt="A border collie watching a butterfly in the hills" width="780" height="580"></section>
<section id="install"><div class="wrap installer"><div><h2>Install Collie</h2><p>Prefer the plugin for Claude Code or Codex. Guided keeps follow-up skills on the selected source.</p></div>
<div class="console"><div class="options">${commands.map(([n],i)=>`<button aria-pressed="${!i}">${n}</button>`).join('')}</div>
${commands.map(([n,code,en],i)=>`<div class="command" data-for="${i}"><strong>${n}</strong><div class="code"><pre><code>${code}</code></pre><button class="copy" aria-label="${copy}">${icon('copy')}<span>${copy}</span></button></div><p>${en}</p></div>`).join('')}
</div></div></section>
<section class="wrap guide" id="docs"><div><div class="eyebrow">Field guide</div><h2>See Collie in action</h2>
<div class="choices" role="group" aria-label="Choose an example">
${examples.map(({label},i)=>`<button aria-pressed="${i===0}">${label}</button>`).join('')}
</div>
<div class="prompts" aria-live="polite">${prompts.join('')}</div><a class="textlink lessons-link" href="guides/index.html">${icon('book')} Explore the guides</a></div>
<div class="questions">${topics.map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section id="skills"><div class="wrap"><div class="eyebrow">Skill library</div><div class="heading"><h2>Meet the ${ids.length} skills</h2><label>${icon('search')}<input type="search" aria-label="Search skills" placeholder="Search skills"></label></div>
<div class="filters">${groups.map(([en],i)=>`<button aria-pressed="${i===0}">${en}</button>`).join('')}</div>
<div class="list">${groups.map(([en,items],i)=>items.map(([name,a])=>`<a data-group="${i}" href="${repo}/blob/main/${paths.get(name)}"><div><strong>${name}</strong>${icon('link')}</div><p>${a}</p></a>`).join('')).join('')}</div>
<p class="empty" role="status" hidden>No matching skills. Try a different search.</p>
</div></section>`}</main>
<footer class="wrap">${brand}<span>© 2026 Lorenz Hilpert</span><a href="${repo}/blob/main/LICENSE">MIT</a><a href="${repo}/releases">Releases</a><a href="${repo}/issues">Issues</a><a href="https://losoft.dev/imprint/">Imprint</a><a href="https://losoft.dev/privacy/">Privacy</a></footer>
<div id="status" role="status" aria-live="polite"></div></body></html>`;
};
const assets = ['mark.svg','hills.svg','social-preview.png','fonts','style.css','app.js'];
mkdirSync('dist', {recursive:true});
for (const a of assets) cpSync(a,'dist/'+a,{recursive:true});
mkdirSync('dist/guides', {recursive:true});
for (const guide of [false, true]) {
  const page = html(guide);
  for (const [,id] of page.matchAll(/href="#([^"]+)"/g)) if (!page.includes('id="'+id+'"')) throw Error('Dead link '+id);
  if (page.includes('hreflang') || !page.includes('<html lang="en">')) throw Error('Expected English only');
  writeFileSync(guide ? 'dist/guides/index.html' : 'dist/index.html', page);
}
writeFileSync('dist/de.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Redirecting…</title>
<script>location.replace((location.protocol==='file:'?'index.html':'./')+location.search+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=./"></noscript><a href="./">Continue in English</a></html>`);
