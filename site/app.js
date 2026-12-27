const all = selector => [...document.querySelectorAll(selector)];
const get = selector => document.querySelector(selector);
// These controls need this script, so they are hidden without it.
all('.options, .find').forEach(controls => { controls.hidden = false; });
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

const input = get('.search input');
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
if (input) {
  input.oninput = filter;
  filters.forEach((b, i) => b.onclick = () => { input.value = ''; active = i; filter(); });
  filter();
}
function menu(open) {
  const nav = get('#links');
  nav.classList.toggle('open', open);
  if (open) nav.querySelector('a').focus();
  get('#menu').setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', e => menu(Boolean(e.target.closest('#menu')) && !get('#links').classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && get('#links').classList.contains('open')) {
    menu(false);
    get('#menu').focus();
  }
});
let timeout;
for (const b of all('.copy')) b.onclick = async () => {
  const source = b.closest('.code')?.querySelector('code') || b.closest('.example').querySelector('blockquote');
  const value = source.textContent;
  const status = get('#status');
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Selected. Copy manually.';
  }
  clearTimeout(timeout);
  timeout = setTimeout(() => status.textContent = '', 2000);
};
document.body.classList.add('ready');

const limits = all('[data-limit]');
limits.forEach((button, index) => {
  button.onclick = () => {
    const tasks = ['Read', 'Shop', 'Walk'];
    const count = Number(button.dataset.limit) || tasks.length;
    get('#count').textContent = count;
    get('#titles').textContent = tasks.filter(title => title !== 'Shop').slice(0, count).join(', ');
    select(limits, index);
  };
});
