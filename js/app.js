import { extractTrick } from './extract.js';
import { SUPPORT, countByCategory, filterTricks, inOrder } from './filter.js';

const THEME_KEY = 'css-tricks-theme';

const els = {
  search: document.getElementById('search'),
  support: document.getElementById('support-filter'),
  chips: document.getElementById('chips'),
  grid: document.getElementById('tricks'),
  status: document.getElementById('status'),
  count: document.getElementById('trick-count'),
  template: document.getElementById('card-template'),
  theme: document.getElementById('theme-toggle'),
};

const state = { query: '', category: 'all', support: 'all' };
let data = { categories: [], tricks: [] };
const cards = new Map();
const snippets = new Map();

// Theme ---------------------------------------------------------------

function currentTheme() {
  const set = document.documentElement.getAttribute('data-theme');
  if (set) return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeButton() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  els.theme.setAttribute('aria-label', `Switch to ${next} theme`);
  els.theme.title = `Switch to ${next} theme`;
}

els.theme.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage blocked: the theme still changes for this visit.
  }
  // Demo frames listen for the storage event, but it does not reach a
  // document in a different browsing context reliably everywhere, so set
  // the attribute on the loaded frames directly as well.
  for (const frame of els.grid.querySelectorAll('iframe')) {
    try {
      frame.contentDocument?.documentElement.setAttribute('data-theme', next);
    } catch {
      // Frame not loaded yet; it reads the saved theme when it loads.
    }
  }
  updateThemeButton();
});

// Snippets ------------------------------------------------------------

function trickUrl(id) {
  return `tricks/${id}.html`;
}

async function loadSnippet(id) {
  if (!snippets.has(id)) {
    const promise = fetch(trickUrl(id))
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then(extractTrick);
    snippets.set(id, promise);
    promise.catch(() => snippets.delete(id));
  }
  return snippets.get(id);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers or contexts without the async clipboard API.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

function flash(button, text) {
  const original = button.dataset.label ?? button.textContent;
  button.dataset.label = original;
  button.textContent = text;
  clearTimeout(button._timer);
  button._timer = setTimeout(() => {
    button.textContent = original;
  }, 1600);
}

// Rendering -----------------------------------------------------------

// Grow a demo frame to fit its content once it loads, so demos do not get
// an inner scrollbar. The height from the data is the minimum and the space
// reserved before the frame loads. Demos sized from the viewport (dvh) opt
// out with fixedHeight, since they would grow the frame forever.
const MAX_FRAME = 640;

function fitFrame(frame, min) {
  frame.addEventListener('load', () => {
    let doc;
    try {
      doc = frame.contentDocument;
    } catch {
      return;
    }
    if (!doc?.body) return;
    const fit = () => {
      // scrollHeight is never less than the frame itself, so this only
      // grows when the content really overflows.
      const needed = Math.ceil(Math.max(doc.body.getBoundingClientRect().height, doc.documentElement.scrollHeight));
      const height = Math.min(MAX_FRAME, Math.max(min, needed));
      frame.style.height = `${height}px`;
    };
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(doc.body);
  });
}

function categoryName(id) {
  return data.categories.find((c) => c.id === id)?.name ?? id;
}

function buildCard(trick) {
  const node = els.template.content.firstElementChild.cloneNode(true);
  node.id = trick.id;
  node.dataset.category = trick.category;

  node.querySelector('.category').textContent = categoryName(trick.category);
  const badge = node.querySelector('.badge');
  badge.textContent = SUPPORT[trick.support].label;
  badge.classList.add(`badge-${trick.support}`);

  const anchor = node.querySelector('.anchor');
  anchor.href = `#${trick.id}`;
  anchor.textContent = trick.title;
  node.querySelector('.summary').textContent = trick.summary;
  const note = node.querySelector('.support-note');
  if (trick.supportNote) note.textContent = trick.supportNote;
  else note.remove();

  const frame = node.querySelector('iframe');
  frame.src = trickUrl(trick.id);
  frame.title = `Live demo: ${trick.title}`;
  frame.style.height = `${trick.height}px`;
  if (!trick.fixedHeight) fitFrame(frame, trick.height);

  node.querySelector('.open').href = trickUrl(trick.id);
  const mdn = node.querySelector('.mdn');
  mdn.href = trick.mdn;
  mdn.setAttribute('aria-label', `${trick.title} on MDN`);

  for (const button of node.querySelectorAll('.copy')) {
    const part = button.dataset.part;
    button.setAttribute('aria-label', `Copy the ${part.toUpperCase()} for ${trick.title}`);
    button.addEventListener('click', async () => {
      try {
        const snippet = await loadSnippet(trick.id);
        flash(button, (await copyText(snippet[part])) ? 'Copied' : 'Copy failed');
      } catch {
        flash(button, 'Copy failed');
      }
    });
  }

  const details = node.querySelector('details');
  details.addEventListener('toggle', async () => {
    if (!details.open || details.dataset.loaded) return;
    try {
      const snippet = await loadSnippet(trick.id);
      details.querySelector('.code-css').textContent = snippet.css;
      details.querySelector('.code-html').textContent = snippet.html;
      details.dataset.loaded = 'true';
    } catch {
      details.querySelector('.code-css').textContent = 'Could not load the code. Open the demo instead.';
    }
  });

  // Fetch the snippet early when the pointer or focus reaches the card, so
  // the copy happens straight after the click.
  const warm = () => loadSnippet(trick.id).catch(() => {});
  node.addEventListener('pointerenter', warm, { once: true });
  node.addEventListener('focusin', warm, { once: true });
  return node;
}

function renderChips() {
  const counts = countByCategory(data.tricks);
  const items = [{ id: 'all', name: 'All' }, ...data.categories];
  els.chips.replaceChildren(
    ...items.map((c) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.dataset.category = c.id;
      chip.setAttribute('aria-pressed', String(state.category === c.id));
      if (c.blurb) chip.title = c.blurb;
      chip.append(c.name, ' ');
      const n = document.createElement('span');
      n.className = 'chip-count';
      n.textContent = counts[c.id] ?? 0;
      chip.append(n);
      chip.addEventListener('click', () => {
        state.category = c.id;
        for (const other of els.chips.children) {
          other.setAttribute('aria-pressed', String(other.dataset.category === c.id));
        }
        render();
      });
      return chip;
    }),
  );
}

// moveBefore() keeps a frame loaded while it moves; browsers without it
// fall back to append(), which reloads the demo.
function placeCard(card) {
  if (card.isConnected && els.grid.moveBefore) els.grid.moveBefore(card, null);
  else els.grid.append(card);
}

function render() {
  const results = filterTricks(data.tricks, state);
  const visible = new Set(results.map((t) => t.id));
  // Reuse the cards, and move them only when the order changes: moving a
  // card reloads the demo in its frame and loses its state.
  const wanted = results.map((t) => t.id);
  if (!inOrder([...els.grid.children].map((card) => card.id), wanted)) {
    for (const id of wanted) placeCard(cards.get(id));
  }
  for (const [id, card] of cards) card.hidden = !visible.has(id);

  const filtered = state.query || state.category !== 'all' || state.support !== 'all';
  if (!results.length) els.status.textContent = 'No tricks match. Try a shorter search or another category.';
  else if (filtered) els.status.textContent = `${results.length} of ${data.tricks.length} tricks`;
  else els.status.textContent = '';
}

let searchTimer;
els.search.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = els.search.value;
    render();
  }, 120);
});

els.support.addEventListener('change', () => {
  state.support = els.support.value;
  render();
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && document.activeElement !== els.search && !event.target.closest?.('input, textarea, select')) {
    event.preventDefault();
    els.search.focus();
  }
});

async function init() {
  updateThemeButton();
  try {
    const res = await fetch('data/tricks.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch {
    els.status.textContent = 'Could not load the tricks. Run the page through a local server (npm start) rather than opening the file directly.';
    return;
  }
  els.count.textContent = data.tricks.length;
  for (const trick of data.tricks) cards.set(trick.id, buildCard(trick));
  // A level no trick has right now would only lead to an empty list.
  for (const option of els.support.options) {
    option.disabled = option.value !== 'all' && !data.tricks.some((t) => t.support === option.value);
  }
  renderChips();
  render();

  // Jump to a shared #trick-id link once the cards exist.
  const target = location.hash.slice(1);
  if (target && cards.has(target)) cards.get(target).scrollIntoView();
}

init();
