import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync } from 'node:fs';
import { groups, commands, examples } from './catalog.mjs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const repo = 'https://github.com/lorenzh/collie';
const version = JSON.parse(readFileSync('../package.json')).version;
const paths = new Map([...readFileSync('../README.md', 'utf8').matchAll(/^\| [a-z-]+ \| \[([a-z-]+)\]\((skills\/[^)]+)\)/gm)].map(m => [m[1], m[2]]));
const ids = groups.flatMap(g => g[2].map(x => x[0]));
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
const logo = '<a class="brand" href="#top"><img width="46" height="46" src="mark.svg" alt="">Collie</a>';
const html = de => {
  const t = (en, german) => de ? german : en;
  const labels = [t('Install','Installation'), t('Docs','Doku'), 'Skills'];
  const info = t('A set of 24 open-source skills for Claude Code and Codex. Describe what you want to build. Collie helps your agent plan, code and check the result.', '24 Open-Source-Skills für Claude Code und Codex. Beschreibe deine Idee. Collie hilft deinem Agenten bei der Planung, der Umsetzung und beim Testen.');
  const copy = t('Copy','Kopieren');
  const prompts = examples.map(({label, prompt, project, result, skills}) => {
    const links = skills.map(name => {
      if (!paths.has(name)) throw Error('Unknown example skill ' + name);
      return `<a href="${repo}/blob/main/${paths.get(name)}">${name}</a>`;
    });
    return `<article><h3>${t(...label)}</h3>
      <blockquote>${t(...prompt)}</blockquote>
      <button class="copy example">${icon('copy')}<span>${t('Copy example','Beispiel kopieren')}</span></button>
      <div class="outcome">
        <strong>${t('Test result','Ergebnis im Test')} · ${project}</strong>
        <p>${t(...result)}</p>
      </div>
      <div class="flow"><span>${t('Related skills','Passende Skills')}</span>${links.join('')}</div></article>`;
  });
  const topics = [
    [t('How do I start?','Wie fange ich an?'), t('Choose one installation method above. Open your project in a new agent session and start with “Collie”. If you are unsure, ask “Collie-help, how do I ask for an explanation without changing files?”','Wähle oben einen Installationsweg. Öffne dein Projekt in einer neuen Sitzung und beginne mit „Collie“. Bei Unsicherheit hilft „Collie-help, wie bitte ich um eine Erklärung ohne Dateiänderungen?“')],
    [t('What is a skill?','Was ist ein Skill?'), t('A skill is a set of instructions your coding agent can read for one task. Collie picks a starting point and brings in specialists when useful. You can also name a skill directly, such as “audit” for a read-only assessment.','Ein Skill ist eine Anleitung für eine bestimmte Aufgabe. Collie sucht einen passenden Einstieg und zieht bei Bedarf Spezialisten hinzu. Du kannst einen Skill direkt nennen, etwa „audit“ für eine Analyse ohne Änderungen.')],
    [t('Can Collie start automatically?','Kann Collie automatisch starten?'), t('Ask “Collie-setup, preview automatic activation for this project.” Review the proposed rule in CLAUDE.md or AGENTS.md. If it looks right, ask Collie-setup to enable it. Shared project rules also affect teammates.','Frage „Collie-setup, zeig mir eine Vorschau für den automatischen Start.“ Prüfe die Regel in CLAUDE.md oder AGENTS.md und bitte Collie-setup dann um die Aktivierung. Geteilte Projektregeln gelten auch für dein Team.')],
    [t('How can I keep changes small?','Wie bleiben Änderungen überschaubar?'), t('Ask for a plan first. Try “Find one maintainability problem in the checkout flow. Explain the tradeoff and wait before editing.” For parallel work, ask project-setup about Git worktrees. Each worktree keeps a separate copy of the files.','Bitte zuerst um einen Plan. Zum Beispiel „Finde ein Wartungsproblem im Bestellablauf. Erkläre Vor- und Nachteile und warte vor Änderungen.“ Für parallele Arbeit kann project-setup Git-Worktrees einrichten. Jeder Worktree hat eine eigene Arbeitskopie.')],
    [t('What if the skills are missing?','Was tun, wenn Skills fehlen?'), t('Restart the session in the project where you installed Collie. Check the plugin list or run npx skills list in the project folder. Use one installation method per client. Remove duplicates only after saving local changes.','Starte eine neue Sitzung im richtigen Projekt. Prüfe die Plugin-Liste oder führe npx skills list im Projektordner aus. Nutze pro Client einen Installationsweg. Sichere lokale Änderungen, bevor du doppelte Skills entfernst.')],
    [t('How do I update or disable Collie?','Wie aktualisiere oder deaktiviere ich Collie?'), t('For a skills CLI install, run npx skills update. For a plugin, refresh its marketplace and update Collie in the client. Before uninstalling, ask collie-setup to remove only its unchanged activation block. Check the diff if you customized it.','Bei einer CLI-Installation nutze npx skills update. Bei Plugins aktualisiere den Marktplatz und das Plugin im Client. Bitte collie-setup vor der Deinstallation, nur den unveränderten Aktivierungsblock zu entfernen. Prüfe bei eigenen Anpassungen die Änderungen.')]
  ];
  return `<!doctype html>
<html lang="${t('en','de')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Collie — ${t('Your coding companion','Dein Coding-Begleiter')}</title>
<meta name="description" content="${info}"><meta name="theme-color" content="#fcf9ef">
<link rel="icon" href="mark.svg"><link rel="alternate" hreflang="en" href="index.html"><link rel="alternate" hreflang="de" href="de.html">
<link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head>
<body id="top"><a class="skip" href="#main">${t('Skip to content','Zum Inhalt')}</a>
<header class="wrap">${logo}
<nav id="links">${labels.map((v,i)=>`<a href="#${['install','docs','skills'][i]}">${v}</a>`).join('')}</nav>
<div class="tools"><a class="lang" href="${t('de','index')}.html" hreflang="${t('de','en')}" aria-label="${t('Deutsch','English')}">${t('DE','EN')}</a>
<a class="github" href="${repo}" aria-label="GitHub">${icon('github')}<span>GitHub</span>${icon('link')}</a>
<button id="menu" aria-label="${t('Menu','Menü')}" aria-expanded="false" aria-controls="links">${icon('menu')}</button></div></header>
<main id="main">
<section class="hero wrap"><div class="intro">
<a class="version" href="${repo}/releases/tag/v${version}"><span></span>Open source <i>/</i> v${version}</a>
<h1>${t('Your coding','Dein Coding-')}<br><em>${t('companion','Begleiter')}<b>.</b></em></h1>
<p>${info}</p><div class="actions"><a class="primary" href="#install">${t('Get started','Loslegen')} ${icon('down')}</a>
<a class="textlink" href="#docs">${icon('book')} ${t('Read the docs','Zur Doku')}</a></div>
</div><img class="art" src="hills.svg" alt="${t('A border collie watching a butterfly in the hills','Ein Border Collie beobachtet einen Schmetterling in den Hügeln')}" width="780" height="580"></section>
<section id="install"><div class="wrap installer"><div><h2>${t('Install Collie','Collie installieren')}</h2><p>${t('Pick one method per agent.','Wähle einen Weg pro Agent.')}</p></div>
<div class="console"><div class="options">${commands.map(([n],i)=>`<button aria-pressed="${!i}">${n}</button>`).join('')}</div>
${commands.map(([n,code,en,ger],i)=>`<div class="command" data-for="${i}"><strong>${n}</strong><div class="code"><pre><code>${code}</code></pre><button class="copy" aria-label="${copy}">${icon('copy')}<span>${copy}</span></button></div><p>${t(en,ger)}</p></div>`).join('')}
</div></div></section>
<section class="wrap guide" id="docs"><div><div class="eyebrow">${t('Field guide','Anleitung')}</div><h2>${t('See Collie in action','Collie in Aktion')}</h2>
<div class="choices" role="group" aria-label="${t('Choose an example','Beispiel auswählen')}">
${examples.map(({label},i)=>`<button aria-pressed="${i===0}">${t(...label)}</button>`).join('')}
</div>
<div class="prompts" aria-live="polite">${prompts.join('')}</div></div>
<div class="questions">${topics.map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section id="skills"><div class="wrap"><div class="eyebrow">${t('Skill library','Skill-Bibliothek')}</div><div class="heading"><h2>${t('Meet the 24 skills','Alle 24 Skills')}</h2><label>${icon('search')}<input type="search" aria-label="${t('Search skills','Skills suchen')}" placeholder="${t('Search skills','Skills suchen')}"></label></div>
<div class="filters">${groups.map(([en,ger],i)=>`<button aria-pressed="${i===0}">${t(en,ger)}</button>`).join('')}</div>
<div class="list">${groups.map(([en,ger,items],i)=>items.map(([name,a,b])=>`<a data-group="${i}" href="${repo}/blob/main/${paths.get(name)}"><div><strong>${name}</strong>${icon('link')}</div><p>${t(a,b)}</p></a>`).join('')).join('')}</div>
<p class="empty" role="status" hidden>${t('No matching skills. Try a different search.','Kein Treffer. Versuche einen anderen Suchbegriff.')}</p>
</div></section></main>
<footer class="wrap">${logo}<span>© 2026 Lorenz Hilpert</span><a href="${repo}/blob/main/LICENSE">MIT</a><a href="${repo}/releases">Releases</a><a href="${repo}/issues">Issues</a></footer>
<div id="status" role="status" aria-live="polite"></div></body></html>`;
};
const assets = ['mark.svg','hills.svg','fonts','style.css','app.js'];
mkdirSync('dist', {recursive:true});
for (const a of assets) cpSync(a,'dist/'+a,{recursive:true});
for (const lang of ['en','de']) {
  const page = html(lang==='de');
  for (const [,id] of page.matchAll(/href="#([^"]+)"/g)) if (!page.includes('id="'+id+'"')) throw Error('Dead link '+id);
  writeFileSync('dist/'+(lang==='de'?'de':'index')+'.html',page);
}
