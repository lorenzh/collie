const all = selector => [...document.querySelectorAll(selector)];
const get = selector => document.querySelector(selector);
const de = document.documentElement.lang === 'de';
const options = all('.options button');
function select(buttons, selected) {
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)));
}
function install(i) {
  select(options, i);
  all('.command').forEach((section, j) => section.hidden = i !== j);
}
options.forEach((b, i) => b.onclick = () => install(i));
install(0);
const input = get('input');
const filters = all('.filters button');
let active = 0;
function filter() {
  const query = input.value.toLowerCase().trim();
  select(filters, query ? -1 : active);
  const items = all('.list a');
  for (const a of items) {
    a.hidden = query ? !a.textContent.toLowerCase().includes(query) : Number(a.dataset.group) !== active;
  }
  get('.empty').hidden = items.some(a => !a.hidden);
}
input.oninput = filter;
filters.forEach((b, i) => b.onclick = () => { input.value = ''; active = i; filter(); });
filter();
function menu(open) {
  get('nav').classList.toggle('open', open);
  get('#menu').setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', e => menu(Boolean(e.target.closest('#menu')) && !get('nav').classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && get('nav').classList.contains('open')) {
    menu(false);
    get('#menu').focus();
  }
});
let timeout;
for (const b of all('.copy')) b.onclick = async () => {
  const source = b.closest('.code')?.querySelector('code') || get('blockquote');
  const value = source.textContent.replace(/^“|”$/g,'');
  const status = get('#status');
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = de ? 'Kopiert!' : 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(source);
    if (source.tagName === 'BLOCKQUOTE') {
      range.setStart(source.firstChild,1);
      range.setEnd(source.firstChild, source.textContent.length - 1);
    }
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = de ? 'Markiert. Bitte manuell kopieren.' : 'Selected. Copy manually.';
  }
  clearTimeout(timeout);
  timeout = setTimeout(() => status.textContent = '', 2000);
};
get('.lang').onclick = e => { e.currentTarget.hash = location.hash; };
document.body.classList.add('ready');
