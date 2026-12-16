// The preview page and every demo must work offline from GitHub Pages:
// no CDNs, web fonts, trackers or other third-party requests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const SITE = 'https://asimcreative.github.io/css-tricks-collection/';
const html = read('index.html');

// Every shipped HTML, CSS and JS file, skipping tests and tooling.
function shipped(dir = '') {
  const out = [];
  for (const name of readdirSync(new URL(dir || '.', root))) {
    const path = dir + name;
    if (['node_modules', '.git', 'tests', 'scripts'].includes(name)) continue;
    if (statSync(new URL(path, root)).isDirectory()) out.push(...shipped(`${path}/`));
    else if (/\.(html|css|js|svg)$/.test(name)) out.push(path);
  }
  return out;
}

const files = shipped();
const REMOTE = /^(https?:)?\/\//i;

// Collect every place a file could make the browser load something.
function references(path, text) {
  const refs = [];
  const add = (kind, value) => refs.push({ kind, value: value.trim() });
  if (path.endsWith('.html') || path.endsWith('.svg')) {
    for (const m of text.matchAll(/<(script|img|iframe|source|video|audio|embed|track|input)\b[^>]*?\ssrc="([^"]*)"/gi)) add(m[1], m[2]);
    for (const m of text.matchAll(/<link\b([^>]*)>/gi)) {
      const href = m[1].match(/\shref="([^"]*)"/)?.[1];
      if (href && !/rel="canonical"/.test(m[1])) add('link', href);
    }
    for (const m of text.matchAll(/\ssrcset="([^"]*)"/gi)) add('srcset', m[1]);
    for (const m of text.matchAll(/<object\b[^>]*\sdata="([^"]*)"/gi)) add('object', m[1]);
    for (const m of text.matchAll(/<(?:image|use)\b[^>]*\s(?:xlink:)?href="([^"]*)"/gi)) add('svg', m[1]);
    for (const m of text.matchAll(/\saction="([^"]*)"/gi)) add('form', m[1]);
  }
  for (const m of text.matchAll(/\burl\(\s*(['"]?)([^'")]*)\1\s*\)/gi)) add('url()', m[2]);
  for (const m of text.matchAll(/@import\s+(?:url\()?\s*['"]?([^'");\s]+)/gi)) add('@import', m[1]);
  for (const m of text.matchAll(/\b(?:fetch|import|importScripts|new Worker|new EventSource|new WebSocket|sendBeacon)\s*\(\s*['"`]([^'"`]*)/g)) add('script', m[1]);
  for (const m of text.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)) add('module', m[1]);
  return refs;
}

test('no file loads anything from another origin', () => {
  assert.ok(files.length > 40, `found only ${files.length} files`);
  for (const path of files) {
    for (const ref of references(path, read(path))) {
      if (ref.kind === 'url()' && /^(data:|#)/.test(ref.value)) continue;
      assert.ok(!REMOTE.test(ref.value), `${path}: ${ref.kind} loads ${ref.value}`);
      assert.ok(!ref.value.startsWith('/'), `${path}: root-relative ${ref.value} breaks on GitHub Pages`);
    }
  }
});

test('relative references point at files that exist', () => {
  for (const path of files) {
    const own = new URL(path, root);
    for (const ref of references(path, read(path))) {
      if (!ref.value || /^(data:|#|mailto:)/.test(ref.value) || REMOTE.test(ref.value)) continue;
      if (ref.value.includes('${')) continue; // template literal, checked below
      // fetch() in the page script resolves against index.html, imports
      // against the module itself.
      const base = ref.kind === 'script' && path.endsWith('.js') ? root : own;
      const target = new URL(ref.value.split(/[?#]/)[0], base);
      assert.ok(existsSync(target), `${path}: missing ${ref.value}`);
    }
  }
});

test('no trackers, analytics or third-party embeds', () => {
  const banned = /google-analytics|googletagmanager|gtag\(|fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|unpkg\.com|cdnjs|facebook\.net|hotjar|plausible|clarity\.ms/i;
  for (const path of files) assert.ok(!banned.test(read(path)), `${path} references a third-party service`);
});

test('the page fetches its data and demos from relative paths', () => {
  const app = read('js/app.js');
  assert.match(app, /fetch\('data\/tricks\.json'\)/);
  assert.match(app, /return `tricks\/\$\{id\}\.html`;/);
});

test('page has the SEO basics', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>[^<]{20,70}<\/title>/);
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1] ?? '';
  assert.ok(description.length >= 70 && description.length <= 160, `description length ${description.length}`);
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}">`));
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:type']) {
    assert.match(html, new RegExp(`<meta property="${prop}" content="[^"]+">`), prop);
  }
  assert.ok(html.includes(`<meta property="og:url" content="${SITE}">`));
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'exactly one h1');
});

test('footer credits the author and links the repository', () => {
  assert.match(html, /Built by <a href="https:\/\/www\.asimsaleem\.dev">Asim Saleem<\/a>/);
  assert.ok(html.includes('https://github.com/asimcreative/css-tricks-collection'));
});

test('controls and demo frames have accessible names', () => {
  assert.match(html, /<label class="visually-hidden" for="search">/);
  assert.match(html, /<label class="visually-hidden" for="support-filter">/);
  assert.match(html, /id="theme-toggle"[^>]*aria-label=/);
  assert.match(html, /class="skip-link" href="#tricks"/);
  assert.match(read('js/app.js'), /frame\.title = `Live demo: \$\{trick\.title\}`/);
});

test('theme is shared between the page and the demos', () => {
  const key = "'css-tricks-theme'";
  assert.ok(html.includes(key), 'index.html');
  assert.ok(read('js/app.js').includes(key), 'js/app.js');
  assert.ok(read('assets/demo.js').includes(key), 'assets/demo.js');
  const css = read('css/site.css');
  assert.match(css, /prefers-color-scheme: dark/);
  assert.match(css, /\[data-theme="dark"\]/);
  assert.match(css, /@media \(max-width: 520px\)/);
});

test('GitHub Pages files exist', () => {
  assert.ok(existsSync(new URL('.nojekyll', root)));
  assert.ok(existsSync(new URL('assets/favicon.svg', root)));
});
