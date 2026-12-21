// Structure of the collection: data/tricks.json and the demo pages in
// tricks/ have to agree, and every demo has to be copy-ready.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { extractTrick, balanced } from '../js/extract.js';
import { SUPPORT } from '../js/filter.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const data = JSON.parse(read('data/tricks.json'));
const files = readdirSync(new URL('tricks/', root)).filter((f) => f.endsWith('.html'));
const pages = Object.fromEntries(data.tricks.map((t) => [t.id, read(`tricks/${t.id}.html`)]));

test('the collection has around forty tricks in known categories', () => {
  assert.ok(data.tricks.length >= 40, `only ${data.tricks.length} tricks`);
  const categories = new Set(data.categories.map((c) => c.id));
  for (const c of data.categories) {
    assert.match(c.id, /^[a-z]+$/);
    assert.ok(c.name && c.blurb, `category ${c.id} needs a name and a blurb`);
    assert.ok(data.tricks.some((t) => t.category === c.id), `category ${c.id} is empty`);
  }
  for (const t of data.tricks) assert.ok(categories.has(t.category), `${t.id}: unknown category ${t.category}`);
});

test('every trick has the required fields', () => {
  const ids = new Set();
  const titles = new Set();
  for (const t of data.tricks) {
    assert.match(t.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `bad id ${t.id}`);
    assert.ok(!ids.has(t.id), `duplicate id ${t.id}`);
    assert.ok(!titles.has(t.title), `duplicate title ${t.title}`);
    ids.add(t.id);
    titles.add(t.title);
    assert.ok(t.title.length >= 5 && t.title.length <= 60, `${t.id}: title length`);
    assert.ok(t.summary.length >= 50 && t.summary.length <= 170, `${t.id}: summary length ${t.summary.length}`);
    assert.ok(t.summary.endsWith('.'), `${t.id}: summary should be a sentence`);
    assert.ok(Object.hasOwn(SUPPORT, t.support), `${t.id}: support ${t.support}`);
    if (t.support !== 'widely') assert.ok(t.supportNote, `${t.id}: newer features need a support note`);
    assert.ok(Array.isArray(t.tags) && t.tags.length >= 2, `${t.id}: tags`);
    assert.match(t.mdn, /^https:\/\/developer\.mozilla\.org\/en-US\/docs\//, `${t.id}: mdn link`);
    assert.ok(Number.isInteger(t.height) && t.height >= 120 && t.height <= 640, `${t.id}: height`);
  }
});

test('data and demo files match one to one', () => {
  const ids = data.tricks.map((t) => `${t.id}.html`).sort();
  assert.deepEqual([...files].sort(), ids);
});

test('every demo page follows the template', () => {
  for (const t of data.tricks) {
    const page = pages[t.id];
    assert.match(page, /^<!DOCTYPE html>\n<html lang="en">/, `${t.id}: doctype and lang`);
    assert.ok(page.includes('<meta name="viewport" content="width=device-width, initial-scale=1">'), `${t.id}: viewport`);
    assert.ok(page.includes(`<title>${t.title.replace(/&/g, '&amp;')} | CSS Tricks Collection</title>`), `${t.id}: title`);
    assert.match(page, /<meta name="description" content="[^"]{40,}">/, `${t.id}: description`);
    assert.ok(
      page.includes(`<link rel="canonical" href="https://asimcreative.github.io/css-tricks-collection/tricks/${t.id}.html">`),
      `${t.id}: canonical`,
    );
    assert.ok(page.includes('<link rel="stylesheet" href="../assets/demo.css">'), `${t.id}: demo.css`);
    assert.ok(page.includes('<script src="../assets/demo.js"></script>'), `${t.id}: demo.js`);
    assert.equal(page.match(/<style id="trick">/g)?.length, 1, `${t.id}: one trick style block`);
    assert.equal(page.match(/<!-- demo:start -->/g)?.length, 1, `${t.id}: demo start marker`);
    assert.equal(page.match(/<!-- demo:end -->/g)?.length, 1, `${t.id}: demo end marker`);
  }
});

test('the copy-ready CSS and HTML can be extracted from every demo', () => {
  for (const t of data.tricks) {
    const { css, html, title } = extractTrick(pages[t.id]);
    assert.equal(title, t.title, `${t.id}: title`);
    assert.ok(css && css.length > 40, `${t.id}: css`);
    assert.ok(html && html.length > 20, `${t.id}: html`);
    assert.ok(balanced(css), `${t.id}: unbalanced braces or brackets in the CSS`);
    assert.ok(!/^\s/.test(css) && !/^\s/.test(html), `${t.id}: snippets should be dedented`);
    assert.ok(!/\t/.test(css + html), `${t.id}: tabs in snippet`);
    assert.ok(!/[ \t]+$/m.test(css + html), `${t.id}: trailing spaces in snippet`);
  }
});

test('demos only use classes that their own CSS or the shared base defines', () => {
  const shared = new Set(['demo-btn', 'demo-note']);
  for (const t of data.tricks) {
    const { css, html } = extractTrick(pages[t.id]);
    const defined = new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]));
    for (const m of html.matchAll(/class="([^"]+)"/g)) {
      for (const cls of m[1].split(/\s+/)) {
        assert.ok(defined.has(cls) || shared.has(cls), `${t.id}: class "${cls}" has no CSS`);
      }
    }
  }
});

test('HTML snippets keep form fields and frames labelled', () => {
  for (const t of data.tricks) {
    const { html } = extractTrick(pages[t.id]);
    for (const m of html.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
      const tag = m[0];
      if (/type="(hidden|submit|button)"/.test(tag)) continue;
      const id = tag.match(/\sid="([^"]+)"/)?.[1];
      const labelled = /aria-label=/.test(tag) || (id && html.includes(`for="${id}"`));
      // Inputs wrapped in a <label> are labelled implicitly.
      const before = html.slice(0, m.index);
      const wrapped = before.lastIndexOf('<label') > before.lastIndexOf('</label>');
      assert.ok(labelled || wrapped, `${t.id}: unlabelled ${tag}`);
    }
    for (const m of html.matchAll(/<img\b[^>]*>/g)) assert.match(m[0], /\salt="/, `${t.id}: img without alt`);
    for (const m of html.matchAll(/\stabindex="0"[^>]*>/g)) assert.match(m[0], /aria-label=/, `${t.id}: focusable region needs a name`);
  }
});

test('animations respect reduced motion', () => {
  for (const t of data.tricks) {
    const { css } = extractTrick(pages[t.id]);
    const animates = /(^|\s)animation(-name)?\s*:\s*(?!none)/m.test(css) || /::view-transition/.test(css);
    // Scroll-driven animations move only as fast as the user scrolls, so
    // they do not need the opt-out.
    if (!animates || /animation-timeline:\s*scroll\(/.test(css)) continue;
    assert.match(css, /prefers-reduced-motion/, `${t.id}: animation without a prefers-reduced-motion rule`);
  }
});

test('newer features keep a fallback or a support check', () => {
  // These two reached every major browser only at the end of 2026.
  const recent = ['anchor-positioning', 'scroll-driven-animations'];
  for (const t of data.tricks.filter((x) => x.support === 'limited' || recent.includes(x.id))) {
    const { css } = extractTrick(pages[t.id]);
    assert.match(css, /@supports/, `${t.id}: needs an @supports fallback`);
  }
});
