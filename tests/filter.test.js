import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalize, tokenize, scoreTrick, filterTricks, countByCategory, inOrder } from '../js/filter.js';

const data = JSON.parse(readFileSync(new URL('../data/tricks.json', import.meta.url), 'utf8'));
const ids = (list) => list.map((t) => t.id);

test('normalize keeps CSS punctuation and drops the rest', () => {
  assert.equal(normalize('  :HAS()  selector! '), ':has() selector');
  assert.equal(normalize('Café @property'), 'cafe @property');
  assert.equal(normalize('light-dark()'), 'light-dark()');
  assert.equal(normalize(null), '');
  assert.deepEqual(tokenize('grid,  subgrid'), ['grid', 'subgrid']);
  assert.deepEqual(tokenize('   '), []);
});

test('no query returns everything in the original order', () => {
  assert.deepEqual(ids(filterTricks(data.tricks)), ids(data.tricks));
  assert.deepEqual(ids(filterTricks(data.tricks, { query: '  ' })), ids(data.tricks));
});

test('finds tricks by name, tag and CSS syntax', () => {
  assert.equal(filterTricks(data.tricks, { query: ':has' })[0].id, 'has-selector');
  assert.equal(filterTricks(data.tricks, { query: 'subgrid' })[0].id, 'subgrid');
  assert.equal(filterTricks(data.tricks, { query: 'carousel' })[0].id, 'scroll-snap');
  assert.equal(filterTricks(data.tricks, { query: 'dark mode' })[0].id, 'light-dark');
  assert.equal(filterTricks(data.tricks, { query: 'tooltip' })[0].id, 'anchor-positioning');
  assert.equal(filterTricks(data.tricks, { query: 'clamp' })[0].id, 'fluid-type-clamp');
  assert.ok(ids(filterTricks(data.tricks, { query: 'container' })).includes('container-queries'));
  assert.ok(ids(filterTricks(data.tricks, { query: '@property' })).includes('property-animation'));
});

test('every query word has to match', () => {
  assert.deepEqual(filterTricks(data.tricks, { query: 'grid zzzz' }), []);
  const both = filterTricks(data.tricks, { query: 'grid center' });
  assert.ok(both.length >= 1);
  assert.equal(both[0].id, 'grid-center');
});

test('title hits rank above summary hits', () => {
  const trick = { id: 'x', title: 'Sticky header', tags: [], summary: 'A header that stays put.' };
  const other = { id: 'y', title: 'Other', tags: [], summary: 'Mentions sticky once.' };
  assert.ok(scoreTrick(trick, ['sticky']) > scoreTrick(other, ['sticky']));
  assert.equal(scoreTrick(other, ['grid']), 0);
});

test('category and support filters combine with the query', () => {
  const layout = filterTricks(data.tricks, { category: 'layout' });
  assert.ok(layout.length > 0 && layout.every((t) => t.category === 'layout'));
  const newly = filterTricks(data.tricks, { support: 'newly' });
  assert.ok(newly.length > 0 && newly.every((t) => t.support === 'newly'));
  assert.deepEqual(filterTricks(data.tricks, { query: 'subgrid', category: 'motion' }), []);
  assert.deepEqual(
    ids(filterTricks(data.tricks, { query: 'popover', category: 'ui' })).sort(),
    ids(filterTricks(data.tricks, { query: 'popover' }).filter((t) => t.category === 'ui')).sort(),
  );
});

test('inOrder tells when cards can stay where they are', () => {
  const all = ids(data.tricks);
  assert.equal(inOrder(all, all), true);
  // Filtering by category or support keeps the original order...
  for (const c of data.categories) assert.equal(inOrder(all, ids(filterTricks(data.tricks, { category: c.id }))), true, c.id);
  assert.equal(inOrder(all, []), true);
  // ...a search sorts by score, and cards that are not on the page need placing.
  assert.equal(inOrder(['a', 'b', 'c'], ['c', 'a']), false);
  assert.equal(inOrder([], ['a']), false);
  assert.equal(inOrder(['a'], ['a', 'b']), false);
});

test('countByCategory adds up', () => {
  const counts = countByCategory(data.tricks);
  assert.equal(counts.all, data.tricks.length);
  const sum = data.categories.reduce((n, c) => n + counts[c.id], 0);
  assert.equal(sum, data.tricks.length);
});
