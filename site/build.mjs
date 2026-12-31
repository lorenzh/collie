import { guides } from './guides.mjs';
import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync, rmSync } from 'node:fs';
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
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H4a1 1 0 0 0-1 1v11h2"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  github:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.55v-2.14c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.12-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.42.36.78 1.06.78 2.14v3.15c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .7Z"/>'
};
const icon = n => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${symbols[n]}</svg>`;
const others = [
  ['taube', 'Taube', 'Use one harness to run the others. Claude Code can ask Codex for a review, for example.', 329, 400],
  ['basset', 'Basset', 'Shows whether an agent really uses a skill, and what it does with it.', 359, 400],
  ['seal', 'Seal', 'An MCP server that lets your AI agent slice, print and calibrate on your 3D printer.', 664, 820],
];
// A recorded run from evals/development/collie/benchmark: task "collie", client "codex",
// modes "plain" and "stack". The request was German. The texts sum up the notes in runs.csv.
const run = {
  prompt: 'I want to build an app for our small club. We write in the group chat who’s coming to training, and I lose track. I’ve never programmed. Where do I start?',
  results: [
    ['Without Collie', 'It started small, but it talked about HTML, CSS, JavaScript and no-code.', true],
    ['With Collie', 'Start with a small sketch: who’s coming to training? No technical terms, and it asked one question back.', false],
  ],
};
const topics = [
  ['What is a skill?', 'A text file with instructions for one kind of task, for example a review. Your agent opens it when the task fits. You can also ask for one by name, such as “collie-audit”.'],
  ['Can Collie start by itself?', 'Yes. Ask “Collie-setup, preview automatic activation for this project.” It shows you the rule it would add to your CLAUDE.md or AGENTS.md. If you like it, tell it to go ahead. Other people who work in the project get the rule too.'],
  ['My agent doesn’t find the skills. What now?', 'Start a new session in the project where you installed Collie. If that doesn’t help, look at the plugin list or run <code>npx skills list</code> in the project folder. Don’t install Collie twice for the same agent, an old copy could stay active.'],
  ['How do I update or remove it?', 'Installed with <code>npx skills</code>? Run <code>npx skills update</code>. For a plugin, refresh the marketplace and update Collie in your agent. Before you remove it, ask collie-setup to take its rule out of your project, if you added one.'],
];
const family = base => `<nav class="p-family" aria-label="Projects by Lorenz Hilpert"><a href="https://losoft.dev/">losoft.dev</a><ul>
${['Collie', 'Basset', 'Taube', 'Seal'].map(name => {
    const id = name.toLowerCase();
    const own = name === 'Collie';
    return `<li><a href="${own ? base + 'index.html' : `https://${id}.losoft.dev/`}"${own ? ' aria-current="true"' : ''}><img src="${base}brand/${id}-logo.webp" alt="" width="22" height="22">${name}</a></li>`;
  }).join('\n')}
</ul></nav>`;
const copyButton = label => `<button class="copy" type="button" aria-label="${label}">${icon('copy')}<span>Copy</span></button>`;

const home = () => `<div class="p-hero"><div class="p-wrap">
<div><h1>Your guide for software projects.</h1>
<p class="p-lead">Tell Collie what you want to build or what’s broken. It picks the right skill, so you don’t have to know them all. Works in Claude Code, Codex and other coding agents.</p>
<div class="p-actions"><a class="p-button is-main" href="#install">Get started</a><a class="p-button" href="guides/index.html">Read the guides</a></div></div>
<div class="p-stage"><img class="p-animal" src="brand/collie.webp" alt="Collie, a border collie folded from paper, with an orange bandana" width="562" height="820">
<div class="p-card"><p class="p-bubble">${run.prompt}</p>
<ul class="p-steps">${run.results.map(([who, did, muted]) => `<li${muted ? ' class="muted"' : ''}><b>${who}</b><p>${did}</p></li>`).join('')}</ul>
<p class="p-source">Codex got this question twice, in German. <a href="https://losoft.dev/notes/collie-what-skills-change/">See the whole test</a></p></div></div>
</div></div>
<section class="p-wrap section story"><h2>It started as my own stack</h2>
<p>I wanted to get my projects going faster, with fewer prompts. So I wrote skills for my coding agents. One for reviewing a change, one for finding a bug, one for writing an issue. By now there are ${ids.length}.</p>
<p>In Collie I’m bringing them together, so that others can use them too.</p></section>
<section class="p-wrap section" id="examples"><h2>Just ask</h2>
<p class="intro">Start your prompt with “Collie”. These three ran on open source projects.</p>
<div class="examples">${examples.map(({ label, prompt, project, about, result }) => `<article class="example"><h3>${label}</h3><blockquote>${prompt}</blockquote>${copyButton('Copy the prompt: ' + label)}
<div class="came-back"><strong>What came back</strong><p>${result}</p><p class="where">Tried on ${project}, ${about}</p></div></article>`).join('')}</div>
<p class="after"><a href="guides/index.html">More to try, with a prompt to check the result</a></p></section>
<section class="p-wrap section" id="results"><h2>Does it help?</h2><div class="result">
<div><p>It felt better with Collie. But I’d written the skills myself, so of course it did. That’s why Claude Code and Codex got the same tasks twice, once with Collie and once without. A model scored the answers and wasn’t told which was which.</p>
<p>With Collie they planned better and kept their changes smaller. For the code itself it made no difference. On six small tasks every solution passed, with or without Collie.</p>
<p><a href="https://losoft.dev/notes/collie-what-skills-change/">Read the whole test</a></p></div>
<table><caption>Answers with a full score</caption><thead><tr><th scope="col">Agent</th><th scope="col">Without Collie</th><th scope="col">With Collie</th></tr></thead>
<tbody><tr><th scope="row">Claude Code</th><td>17 of 21</td><td>20 of 21</td></tr><tr><th scope="row">Codex</th><td>5 of 21</td><td>16 of 21</td></tr></tbody></table></div></section>
<section class="p-wrap section" id="install"><h2>Install</h2>
<p class="intro">For Claude Code and Codex there’s a plugin. For other agents, use npx skills. Start a new session afterwards.</p>
<div class="pills options" hidden role="group" aria-label="How to install">${commands.map(([name], i) => `<button type="button" aria-pressed="${!i}">${name}</button>`).join('')}</div>
${commands.map(([name, code, hint]) => `<div class="command"><strong>${name}</strong><div class="code"><pre tabindex="0" role="region" aria-label="Commands for ${name}"><code>${code}</code></pre>${copyButton('Copy the commands for ' + name)}</div><p>${hint}</p></div>`).join('')}
<p class="after">Not sure what to ask first? Try “Collie-help, how do I start?”</p></section>
<section class="p-wrap section" id="skills"><h2>All ${ids.length} skills</h2>
<p class="intro">A skill is a text file. Follow a link and you can read what your agent reads.</p>
<div class="find" hidden><label class="search">${icon('search')}<input type="search" aria-label="Search skills" placeholder="Search"></label>
<div class="pills filters" role="group" aria-label="Show skills for">${groups.map(([name], i) => `<button type="button" aria-pressed="${!i}">${name}</button>`).join('')}</div></div>
<div class="list">${groups.map(([, items], i) => items.map(([name, does]) => `<a data-group="${i}" href="${repo}/blob/main/${paths.get(name)}"><strong>${name}</strong><span>${does}</span></a>`).join('')).join('')}</div>
<p class="empty" role="status" hidden>No skill matches that. Try another word.</p></section>
<section class="p-wrap section" id="questions"><h2>Questions</h2><div class="questions">${topics.map(([q, a]) => `<details><summary>${q}</summary><p class="answer">${a}</p></details>`).join('')}</div></section>`;

const page = (guide = false) => {
  const base = guide ? '../' : '';
  const start = guide ? '../index.html' : '';
  const canonical = site + (guide ? 'guides/' : '');
  const title = guide ? 'Collie guides: build something small' : 'Collie: your guide for software projects';
  const info = guide ? 'Six things to try with Collie, each with a prompt to start and one to check the result.' : `Tell Collie what you want to build or what’s broken, and it picks the right one of its ${ids.length} skills. For Claude Code, Codex and other coding agents.`;
  const alt = 'Collie, a border collie folded from paper, next to the words: Your guide for software projects.';
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${info}">
<meta name="theme-color" content="#edf5ec" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0e231d" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:url" content="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${info}">
<meta property="og:image" content="${site}social-preview.png"><meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1280"><meta property="og:image:height" content="640"><meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}brand/icon.png"><link rel="apple-touch-icon" href="${base}brand/apple-touch-icon.png">
<link rel="preload" href="${base}fonts/onest.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}base.css"><link rel="stylesheet" href="${base}style.css"><script defer src="${base}app.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>
${family(base)}
<header class="head"><div class="p-wrap"><a class="brand" href="${start}#top"><img src="${base}brand/collie-logo.webp" alt="" width="36" height="36">Collie</a>
<nav id="links" aria-label="Collie"><a href="${start}#examples">Examples</a><a href="${base}guides/index.html"${guide ? ' aria-current="page"' : ''}>Guides</a><a href="${start}#skills">Skills</a><a href="${start}#install">Install</a></nav>
<a class="icon-link" href="${repo}" aria-label="Collie on GitHub">${icon('github')}</a>
<button id="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links">${icon('menu')}</button></div></header>
<main id="main">${guide ? guides(copyButton) : home()}
<section class="p-wrap p-more" aria-labelledby="more"><h2 id="more">My other projects</h2><div class="p-more-grid">
${others.map(([id, name, does, width, height]) => `<a class="p-project ${id}" href="https://${id}.losoft.dev/"><img src="${base}brand/${id}.webp" alt="" loading="lazy" width="${width}" height="${height}"><span><strong>${name}</strong><span>${does}</span></span></a>`).join('\n')}
</div></section></main>
<footer class="p-footer"><div class="p-wrap">
<nav aria-label="More about Collie"><a href="${repo}/releases/tag/v${version}">Collie ${version}</a><a href="${repo}/blob/main/PRINCIPLES.md">Principles</a><a href="${repo}/issues">Issues</a><a href="${repo}">GitHub</a></nav>
<nav aria-label="Legal"><a href="https://losoft.dev/imprint/">Imprint</a><a href="https://losoft.dev/privacy/">Privacy</a></nav>
<p>By <a href="https://losoft.dev/">Lorenz Hilpert</a>. Open source under the <a href="${repo}/blob/main/LICENSE">MIT license</a>.</p></div></footer>
<div id="status" role="status" aria-live="polite"></div></body></html>`;
};
const assets = ['brand','social-preview.png','fonts','base.css','style.css','app.js'];
rmSync('dist', {recursive:true, force:true});
mkdirSync('dist', {recursive:true});
for (const a of assets) cpSync(a,'dist/'+a,{recursive:true});
mkdirSync('dist/guides', {recursive:true});
for (const guide of [false, true]) {
  const html = page(guide);
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes('id="'+id+'"')) throw Error('Dead link '+id);
  if (html.includes('hreflang') || !html.includes('<html lang="en">')) throw Error('Expected English only');
  writeFileSync(guide ? 'dist/guides/index.html' : 'dist/index.html', html);
}
writeFileSync('dist/de.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Redirecting…</title>
<script>location.replace((location.protocol==='file:'?'index.html':'./')+location.search+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=./"></noscript><a href="./">Continue in English</a></html>`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', 'guides/'].map(path => `<url><loc>${site}${path}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
