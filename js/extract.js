// Read the copy-ready parts out of a demo page in tricks/.
// Pure string functions, shared by the page, the Markdown builder and tests.
//
// A demo page keeps the technique's CSS in <style id="trick"> and the demo
// markup between <!-- demo:start --> and <!-- demo:end --> comments.

const STYLE = /<style id="trick">([\s\S]*?)<\/style>/;
const MARKUP = /<!-- demo:start -->([\s\S]*?)<!-- demo:end -->/;

// Remove blank lines at both ends and the indentation every line shares.
export function dedent(text) {
  const lines = String(text).replace(/\r\n/g, '\n').split('\n');
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut).replace(/\s+$/, '')).join('\n');
}

export function extractTrick(page) {
  const css = page.match(STYLE);
  const markup = page.match(MARKUP);
  const title = page.match(/<title>([^<]*)<\/title>/);
  return {
    css: css ? dedent(css[1]) : null,
    html: markup ? dedent(markup[1]) : null,
    title: title ? title[1].replace(/ \| CSS Tricks Collection$/, '') : null,
  };
}

// Strip comments and strings, then check that braces and parentheses pair up.
export function balanced(css) {
  const stripped = String(css)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
  const stack = [];
  const pairs = { '}': '{', ')': '(', ']': '[' };
  for (const ch of stripped) {
    if (ch === '{' || ch === '(' || ch === '[') stack.push(ch);
    else if (ch in pairs && stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}
