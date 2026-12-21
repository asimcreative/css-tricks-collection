// Search and filtering for the trick list. Pure functions, no DOM, so the
// same code runs in the page and in the tests.

export const SUPPORT = {
  widely: { label: 'Widely available', short: 'Widely' },
  newly: { label: 'Newly available', short: 'Newly' },
  limited: { label: 'Limited support', short: 'Limited' },
};

// Lower case, strip accents and collapse anything that is not a letter,
// digit or one of the characters that matter in CSS names (- : @ ( )).
export function normalize(text) {
  return String(text ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\-:@()]+/g, ' ')
    .trim();
}

export function tokenize(query) {
  return normalize(query).split(' ').filter(Boolean);
}

// Weighted fields: a hit in the title counts more than one in the summary.
const FIELDS = [
  ['title', 6],
  ['tags', 4],
  ['id', 3],
  ['summary', 1],
];

function fieldText(trick, field) {
  const value = trick[field];
  return normalize(Array.isArray(value) ? value.join(' ') : value);
}

// Score one trick against the query tokens. Every token has to match
// somewhere, otherwise the score is 0.
export function scoreTrick(trick, tokens) {
  let total = 0;
  for (const token of tokens) {
    let best = 0;
    for (const [field, weight] of FIELDS) {
      const text = fieldText(trick, field);
      if (!text.includes(token)) continue;
      const words = text.split(' ');
      const exact = words.includes(token);
      const prefix = words.some((w) => w.startsWith(token));
      const score = weight * (exact ? 3 : prefix ? 2 : 1);
      if (score > best) best = score;
    }
    if (!best) return 0;
    total += best;
  }
  return total;
}

// Filter by category ("all" for every category) and query. With a query the
// results are sorted by score; without one the original order is kept.
export function filterTricks(tricks, { query = '', category = 'all', support = 'all' } = {}) {
  const tokens = tokenize(query);
  const pool = tricks.filter(
    (t) => (category === 'all' || t.category === category) && (support === 'all' || t.support === support),
  );
  if (!tokens.length) return pool;
  return pool
    .map((trick, index) => ({ trick, index, score: scoreTrick(trick, tokens) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((r) => r.trick);
}

// True when the elements already on the page appear in the wanted order.
// Moving an <iframe> in the document reloads it, so the page only moves the
// cards when it has to.
export function inOrder(current, wanted) {
  const position = new Map(current.map((id, index) => [id, index]));
  let last = -1;
  for (const id of wanted) {
    const at = position.get(id) ?? -1;
    if (at <= last) return false;
    last = at;
  }
  return true;
}

export function countByCategory(tricks) {
  const counts = { all: tricks.length };
  for (const t of tricks) counts[t.category] = (counts[t.category] ?? 0) + 1;
  return counts;
}
