import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { buildMarkdown, fence, githubSlug, loadCollection } from '../scripts/build-markdown.js';

const markdown = readFileSync(new URL('../TRICKS.md', import.meta.url), 'utf8');
const data = loadCollection();

test('TRICKS.md is up to date (run npm run build)', () => {
  assert.equal(markdown, buildMarkdown());
});

test('every trick appears with both snippets', () => {
  for (const t of data.tricks) {
    assert.ok(markdown.includes(`### ${t.title}\n`), `${t.id}: heading`);
    assert.ok(markdown.includes(`\`\`\`css\n${t.css}\n\`\`\``), `${t.id}: css block`);
    assert.ok(markdown.includes(`\`\`\`html\n${t.html}\n\`\`\``), `${t.id}: html block`);
  }
});

test('contents links point at headings and file links exist', () => {
  const anchors = new Set([...markdown.matchAll(/^#{2,3} (.+)$/gm)].map((m) => githubSlug(m[1])));
  const links = [...markdown.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length >= data.tricks.length);
  for (const link of links) assert.ok(anchors.has(link), `broken anchor #${link}`);
  for (const [, file] of markdown.matchAll(/\]\((tricks\/[^)]+)\)/g)) {
    assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `missing ${file}`);
  }
});

test('titles make unique anchors', () => {
  const slugs = data.tricks.map((t) => githubSlug(t.title));
  assert.equal(new Set(slugs).size, slugs.length);
});

test('fence grows past backticks in the code', () => {
  assert.equal(fence('css', 'a {}'), '```css\na {}\n```');
  assert.equal(fence('', 'x ```` y'), '`````\nx ```` y\n`````');
  assert.equal(githubSlug('The :has() parent selector'), 'the-has-parent-selector');
});
