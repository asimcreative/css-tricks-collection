import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dedent, extractTrick, balanced } from '../js/extract.js';

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<title>Grid centering | CSS Tricks Collection</title>
<style id="trick">
  .box {
    display: grid;
  }
</style>
</head>
<body>
  <!-- demo:start -->
  <div class="box">
    <p>Hi</p>
  </div>
  <!-- demo:end -->
</body>
</html>`;

test('dedent removes shared indentation and blank edges', () => {
  assert.equal(dedent('\n    a\n      b\n\n    c  \n\n'), 'a\n  b\n\nc');
  assert.equal(dedent(''), '');
});

test('extractTrick returns css, html and title', () => {
  assert.deepEqual(extractTrick(page), {
    css: '.box {\n  display: grid;\n}',
    html: '<div class="box">\n  <p>Hi</p>\n</div>',
    title: 'Grid centering',
  });
});

test('extractTrick returns nulls when markers are missing', () => {
  assert.deepEqual(extractTrick('<p>nothing</p>'), { css: null, html: null, title: null });
});

test('balanced checks braces, brackets and parentheses', () => {
  assert.equal(balanced('a { b: calc(1px + (2px)); }'), true);
  assert.equal(balanced('a { b: c; '), false);
  assert.equal(balanced('a { content: "}"; }'), true);
  assert.equal(balanced('/* { */ a {}'), true);
  assert.equal(balanced('a { b: rgb(0 0 0; }'), false);
  assert.equal(balanced('[data-x="]"] {}'), true);
});
