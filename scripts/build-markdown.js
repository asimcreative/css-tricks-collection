// Build TRICKS.md from data/tricks.json and the demo pages, so every snippet
// can be read and copied on GitHub without opening the site.
//
//   npm run build
//
// The tests fail when TRICKS.md is out of date.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { extractTrick } from '../js/extract.js';
import { SUPPORT } from '../js/filter.js';

export const SITE_URL = 'https://asimcreative.github.io/css-tricks-collection/';
const root = new URL('../', import.meta.url);

export function githubSlug(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

// A fence longer than any run of backticks inside the code.
export function fence(lang, code) {
  const longest = Math.max(2, ...(code.match(/`+/g) ?? []).map((s) => s.length));
  const marks = '`'.repeat(longest + 1);
  return `${marks}${lang}\n${code}\n${marks}`;
}

export function loadCollection() {
  const data = JSON.parse(readFileSync(new URL('data/tricks.json', root), 'utf8'));
  for (const trick of data.tricks) {
    Object.assign(trick, extractTrick(readFileSync(new URL(`tricks/${trick.id}.html`, root), 'utf8')));
  }
  return data;
}

export function buildMarkdown(data = loadCollection()) {
  const out = [];
  out.push('# CSS Tricks Collection', '');
  out.push(
    `${data.tricks.length} modern CSS techniques with copy-ready code. Each one has a live demo on the site, where you can also search and filter them.`,
    '',
  );
  out.push(`Live demos: ${SITE_URL}`, '');
  out.push(
    'Support levels: **Widely available** works everywhere and has for years; **Newly available** works in all current major browsers; **Limited support** is missing from at least one, and the snippet keeps a fallback.',
    '',
  );

  out.push('## Contents', '');
  for (const category of data.categories) {
    const tricks = data.tricks.filter((t) => t.category === category.id);
    out.push(`- [${category.name}](#${githubSlug(category.name)}) (${tricks.length})`);
    for (const t of tricks) out.push(`  - [${t.title}](#${githubSlug(t.title)})`);
  }
  out.push('');

  for (const category of data.categories) {
    out.push(`## ${category.name}`, '', category.blurb, '');
    for (const t of data.tricks.filter((x) => x.category === category.id)) {
      out.push(`### ${t.title}`, '');
      out.push(t.summary, '');
      const support = `**${SUPPORT[t.support].label}.**`;
      out.push(t.supportNote ? `${support} ${t.supportNote}` : support, '');
      out.push(`[Live demo](${SITE_URL}#${t.id}) · [Demo page](tricks/${t.id}.html) · [MDN](${t.mdn})`, '');
      out.push(fence('css', t.css), '');
      out.push(fence('html', t.html), '');
    }
  }
  return out.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const markdown = buildMarkdown();
  writeFileSync(new URL('TRICKS.md', root), markdown);
  console.log(`TRICKS.md: ${markdown.split('\n').length} lines`);
}
