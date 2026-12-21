# CSS Tricks Collection

40 modern CSS techniques with copy-ready code. Each one has a live demo on the site, where you can also search and filter them.

Live demos: https://asimcreative.github.io/css-tricks-collection/

Support levels: **Widely available** works everywhere and has for years; **Newly available** works in all current major browsers; **Limited support** is missing from at least one, and the snippet keeps a fallback.

## Contents

- [Layout](#layout) (8)
  - [Container queries](#container-queries)
  - [Subgrid for aligned cards](#subgrid-for-aligned-cards)
  - [Responsive grid without media queries](#responsive-grid-without-media-queries)
  - [Centre anything with grid](#centre-anything-with-grid)
  - [aspect-ratio boxes](#aspect-ratio-boxes)
  - [Logical properties for RTL](#logical-properties-for-rtl)
  - [Sticky section headers](#sticky-section-headers)
  - [Page layout with grid-template-areas](#page-layout-with-grid-template-areas)
- [Typography and sizing](#typography-and-sizing) (7)
  - [Fluid typography with clamp()](#fluid-typography-with-clamp)
  - [Readable content width with min()](#readable-content-width-with-min)
  - [Balanced headings with text-wrap](#balanced-headings-with-text-wrap)
  - [Truncate text with an ellipsis](#truncate-text-with-an-ellipsis)
  - [Stop long URLs breaking the layout](#stop-long-urls-breaking-the-layout)
  - [Aligned numbers with tabular-nums](#aligned-numbers-with-tabular-nums)
  - [Full-height sections with dvh](#full-height-sections-with-dvh)
- [Selectors and cascade](#selectors-and-cascade) (7)
  - [The :has() parent selector](#the-has-parent-selector)
  - [:is() and :where() for shorter selectors](#is-and-where-for-shorter-selectors)
  - [Keyboard-only focus rings](#keyboard-only-focus-rings)
  - [Friendly form validation with :user-invalid](#friendly-form-validation-with-user-invalid)
  - [Native CSS nesting](#native-css-nesting)
  - [Cascade layers with @layer](#cascade-layers-with-layer)
  - [Zebra stripes that survive filtering](#zebra-stripes-that-survive-filtering)
- [Colour and theming](#colour-and-theming) (5)
  - [Dark mode with light-dark()](#dark-mode-with-light-dark)
  - [Tints and shades with color-mix()](#tints-and-shades-with-color-mix)
  - [Relative colour syntax](#relative-colour-syntax)
  - [Brand-coloured form controls](#brand-coloured-form-controls)
  - [Gradient text](#gradient-text)
- [Motion and scrolling](#motion-and-scrolling) (7)
  - [Scroll-snap carousel](#scroll-snap-carousel)
  - [View transitions](#view-transitions)
  - [Scroll-driven progress bar](#scroll-driven-progress-bar)
  - [Entry and exit animations with @starting-style](#entry-and-exit-animations-with-starting-style)
  - [Animate custom properties with @property](#animate-custom-properties-with-property)
  - [Respect prefers-reduced-motion](#respect-prefers-reduced-motion)
  - [Smooth anchor scrolling under a sticky header](#smooth-anchor-scrolling-under-a-sticky-header)
- [UI patterns](#ui-patterns) (6)
  - [Popover menus without JavaScript](#popover-menus-without-javascript)
  - [Tooltips with anchor positioning](#tooltips-with-anchor-positioning)
  - [Styled modal dialog and ::backdrop](#styled-modal-dialog-and-backdrop)
  - [Frosted glass with backdrop-filter](#frosted-glass-with-backdrop-filter)
  - [Fade the edges of a scroller with mask-image](#fade-the-edges-of-a-scroller-with-mask-image)
  - [Stop scroll chaining with overscroll-behavior](#stop-scroll-chaining-with-overscroll-behavior)

## Layout

Responsive layouts with grid, container queries and logical properties.

### Container queries

Style a component by the width of its container instead of the viewport, so the same card works in a sidebar and in the main column.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#container-queries) · [Demo page](tricks/container-queries.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)

```css
.cq-wrap {
  container: card / inline-size;
  resize: horizontal;
  overflow: hidden;
  min-width: 220px;
  max-width: 100%;
  padding: 8px;
  border: 2px dashed color-mix(in srgb, CanvasText 25%, Canvas);
  border-radius: 12px;
}

.cq-card {
  display: grid;
  gap: 12px;
  padding: 12px;
  border-radius: 10px;
  background: color-mix(in srgb, CanvasText 6%, Canvas);
}

.cq-media {
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  background: linear-gradient(135deg, #14b8a6, #6366f1);
}

.cq-card h3 {
  margin: 0 0 4px;
  /* cqi: 1% of the container's inline size */
  font-size: clamp(1rem, 4cqi, 1.35rem);
}

.cq-card p {
  margin: 0;
  font-size: 0.9rem;
}

@container card (min-width: 420px) {
  .cq-card {
    grid-template-columns: 140px 1fr;
    align-items: center;
  }

  .cq-media {
    aspect-ratio: 1;
  }
}
```

```html
<div class="cq-wrap">
  <article class="cq-card">
    <div class="cq-media" role="img" aria-label="Product photo"></div>
    <div>
      <h3>Embroidered lawn suit</h3>
      <p>Drag the bottom right corner of the dashed box. Above 420px of container width the card turns into a row, whatever the window size.</p>
    </div>
  </article>
</div>
```

### Subgrid for aligned cards

Line up the titles, descriptions and prices of neighbouring cards even when their text lengths differ.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#subgrid) · [Demo page](tricks/subgrid.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid)

```css
.sg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.sg-card {
  display: grid;
  /* Take three rows of the parent grid and reuse its row tracks */
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  background: color-mix(in srgb, CanvasText 6%, Canvas);
}

.sg-card h3 {
  margin: 0;
  font-size: 1rem;
}

.sg-card p {
  margin: 0;
  font-size: 0.875rem;
}

.sg-card .price {
  align-self: end;
  font-weight: 700;
  color: #0d9488;
}
```

```html
<div class="sg-grid">
  <article class="sg-card">
    <h3>Chai mug</h3>
    <p>Hand painted truck art.</p>
    <p class="price">Rs 1,200</p>
  </article>
  <article class="sg-card">
    <h3>Ajrak cushion cover with a much longer product name</h3>
    <p>Block printed cotton from Sindh, washable.</p>
    <p class="price">Rs 2,450</p>
  </article>
  <article class="sg-card">
    <h3>Peshawari chappal</h3>
    <p>Leather, handmade, sizes 7 to 11. Ships in three days.</p>
    <p class="price">Rs 6,900</p>
  </article>
</div>
```

### Responsive grid without media queries

repeat(auto-fit, minmax(min(100%, 140px), 1fr)) fits as many columns as there is room for, and never overflows on small screens.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#grid-auto-fit) · [Demo page](tricks/grid-auto-fit.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/repeat)

```css
.af-grid {
  display: grid;
  /* min(100%, 140px) stops overflow when the container is narrower than 140px */
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));
  gap: 10px;
}

.af-grid > div {
  padding: 18px 10px;
  border-radius: 8px;
  background: color-mix(in srgb, #6366f1 18%, Canvas);
  text-align: center;
}
```

```html
<div class="af-grid">
  <div>Karachi</div>
  <div>Lahore</div>
  <div>Islamabad</div>
  <div>Peshawar</div>
  <div>Quetta</div>
  <div>Multan</div>
</div>
<p class="demo-note">Resize the window: columns appear and disappear on their own. Use auto-fill instead of auto-fit to keep empty column slots.</p>
```

### Centre anything with grid

Two lines of CSS centre an element both ways, whatever its size.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#grid-center) · [Demo page](tricks/grid-center.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/place-items)

```css
.center-box {
  display: grid;
  place-items: center;
  min-height: 180px;
  border: 2px dashed color-mix(in srgb, CanvasText 25%, Canvas);
  border-radius: 12px;
}

.center-box > * {
  margin: 0;
  padding: 10px 16px;
  border-radius: 8px;
  background: #0d9488;
  color: #fff;
}
```

```html
<div class="center-box">
  <p>Centred in both directions</p>
</div>
```

### aspect-ratio boxes

Keep video embeds, thumbnails and avatars at a fixed shape without the old padding-top hack.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#aspect-ratio) · [Demo page](tricks/aspect-ratio.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio)

```css
.ar-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 10px;
  align-items: start;
}

.ar-box {
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: color-mix(in srgb, #14b8a6 25%, Canvas);
  font: 600 0.85rem/1 ui-monospace, monospace;
}

.ar-video {
  aspect-ratio: 16 / 9;
}

.ar-square {
  aspect-ratio: 1;
}

.ar-portrait {
  aspect-ratio: 4 / 5;
}

/* For real images add: width: 100%; object-fit: cover; */
```

```html
<div class="ar-row">
  <div class="ar-box ar-video">16 / 9</div>
  <div class="ar-box ar-square">1</div>
  <div class="ar-box ar-portrait">4 / 5</div>
</div>
```

### Logical properties for RTL

margin-inline, padding-block and border-inline-start flip automatically for right-to-left languages such as Urdu and Arabic.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#logical-properties) · [Demo page](tricks/logical-properties.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values)

```css
.lp-card {
  margin-block-end: 12px;
  padding-block: 10px;
  padding-inline: 14px 10px;
  border-inline-start: 4px solid #0d9488;
  border-start-end-radius: 8px;
  border-end-end-radius: 8px;
  background: color-mix(in srgb, CanvasText 6%, Canvas);
  text-align: start;
}

.lp-card .lp-badge {
  float: inline-end;
  margin-inline-start: 8px;
  padding-inline: 8px;
  border-radius: 999px;
  background: #0d9488;
  color: #fff;
  font-size: 0.8rem;
}
```

```html
<div class="lp-card" dir="ltr">
  <span class="lp-badge">New</span>
  Your order has been confirmed and will be delivered in 2 days.
</div>
<div class="lp-card" dir="rtl" lang="ur">
  <span class="lp-badge">نیا</span>
  آپ کا آرڈر کنفرم ہو گیا ہے اور دو دن میں پہنچ جائے گا۔
</div>
<p class="demo-note">Same CSS, two directions. With margin-left and border-left the Urdu card would be wrong.</p>
```

### Sticky section headers

position: sticky keeps a header in view while its section scrolls, inside any scroll container.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#sticky) · [Demo page](tricks/sticky.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/position)

```css
.st-scroll {
  height: 210px;
  overflow-y: auto;
  border: 1px solid color-mix(in srgb, CanvasText 20%, Canvas);
  border-radius: 10px;
}

.st-scroll h4 {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 6px 12px;
  background: color-mix(in srgb, #6366f1 22%, Canvas);
}

.st-scroll ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.st-scroll li {
  padding: 6px 12px;
  border-bottom: 1px solid color-mix(in srgb, CanvasText 8%, Canvas);
}
```

```html
<div class="st-scroll" tabindex="0" aria-label="Cities by province">
  <section>
    <h4>Sindh</h4>
    <ul><li>Karachi</li><li>Hyderabad</li><li>Sukkur</li><li>Larkana</li></ul>
  </section>
  <section>
    <h4>Punjab</h4>
    <ul><li>Lahore</li><li>Faisalabad</li><li>Rawalpindi</li><li>Multan</li><li>Sialkot</li></ul>
  </section>
  <section>
    <h4>Khyber Pakhtunkhwa</h4>
    <ul><li>Peshawar</li><li>Abbottabad</li><li>Mardan</li><li>Swat</li></ul>
  </section>
  <section>
    <h4>Balochistan</h4>
    <ul><li>Quetta</li><li>Gwadar</li><li>Turbat</li></ul>
  </section>
</div>
```

### Page layout with grid-template-areas

Name the regions of a layout and rearrange them per breakpoint by redrawing a small ASCII map.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#grid-areas) · [Demo page](tricks/grid-areas.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas)

```css
.ga-page {
  display: grid;
  grid-template-areas:
    "header"
    "main"
    "aside"
    "footer";
  gap: 8px;
}

@media (min-width: 480px) {
  .ga-page {
    grid-template-columns: 1fr 160px;
    grid-template-areas:
      "header header"
      "main   aside"
      "footer footer";
  }
}

.ga-page > * {
  padding: 12px;
  border-radius: 8px;
  background: color-mix(in srgb, CanvasText 7%, Canvas);
}

.ga-page header { grid-area: header; }
.ga-page main { grid-area: main; min-height: 90px; }
.ga-page aside { grid-area: aside; }
.ga-page footer { grid-area: footer; }
```

```html
<div class="ga-page">
  <header>Header</header>
  <main>Main content</main>
  <aside>Sidebar</aside>
  <footer>Footer</footer>
</div>
```

## Typography and sizing

Fluid type, readable line lengths and text that never breaks the layout.

### Fluid typography with clamp()

Font sizes that grow smoothly with the viewport between a minimum and a maximum, with no breakpoints.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#fluid-type-clamp) · [Demo page](tricks/fluid-type-clamp.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)

```css
.fluid h2 {
  margin: 0 0 8px;
  /* min, preferred, max. The rem part keeps browser zoom working. */
  font-size: clamp(1.4rem, 1rem + 2.5vw, 2.6rem);
  line-height: 1.15;
}

.fluid p {
  margin: 0;
  font-size: clamp(0.95rem, 0.9rem + 0.3vw, 1.1rem);
}
```

```html
<div class="fluid">
  <h2>Fresh mangoes from Multan, delivered</h2>
  <p>Resize the window and watch the heading scale between 1.4rem and 2.6rem. Never use vw alone for font sizes: it ignores the user's zoom setting.</p>
</div>
```

### Readable content width with min()

width: min(100% - 2rem, 65ch) gives a centred column with comfortable line length and side gutters on phones, in one line.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#content-width-min) · [Demo page](tricks/content-width-min.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/min)

```css
.measure {
  width: min(100% - 2rem, 65ch);
  margin-inline: auto;
  padding: 12px 0;
  border-inline: 1px dashed color-mix(in srgb, CanvasText 30%, Canvas);
}

.measure p {
  margin: 0;
}
```

```html
<div class="measure">
  <p>Lines of 50 to 75 characters are easiest to read. On a wide screen this column stops at 65 characters; on a phone it keeps a 1rem gutter on each side. No media query and no max-width plus padding combination needed.</p>
</div>
```

### Balanced headings with text-wrap

text-wrap: balance evens out the lines of short headings; text-wrap: pretty avoids a lonely last word in paragraphs.

**Widely available.** balance has been in every major browser since 2024; pretty is not yet in every browser and simply falls back to normal wrapping.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#text-wrap-balance) · [Demo page](tricks/text-wrap-balance.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap)

```css
.tw-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 16px;
}

.tw-demo h3 {
  max-width: 18ch;
  margin: 4px 0 0;
  font-size: 1.3rem;
  line-height: 1.2;
}

.balance {
  text-wrap: balance;
}

.pretty {
  text-wrap: pretty;
}

.tw-label {
  font-size: 0.8rem;
  opacity: 0.7;
}
```

```html
<div class="tw-demo">
  <div>
    <span class="tw-label">Default</span>
    <h3>Eid sale ends tonight at midnight</h3>
  </div>
  <div>
    <span class="tw-label">text-wrap: balance</span>
    <h3 class="balance">Eid sale ends tonight at midnight</h3>
  </div>
</div>
<p class="pretty demo-note">Body text gets text-wrap: pretty, which avoids leaving a single short word on the last line of a paragraph.</p>
```

### Truncate text with an ellipsis

Cut text to one line or to a number of lines with an ellipsis, for product titles and card excerpts.

**Widely available.** Multi-line clamping uses the -webkit- prefixed properties, which every browser supports. The unprefixed line-clamp is still rolling out.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#line-clamp) · [Demo page](tricks/line-clamp.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp)

```css
.one-line {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.clamp-3 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
}

.lc-card {
  max-width: 320px;
  padding: 12px;
  border-radius: 10px;
  background: color-mix(in srgb, CanvasText 6%, Canvas);
}

.lc-card h3 {
  margin: 0 0 6px;
  font-size: 1rem;
}

.lc-card p {
  margin: 0;
  font-size: 0.9rem;
}
```

```html
<article class="lc-card">
  <h3 class="one-line">Hand embroidered Kashmiri shawl in pure wool, 7.5 x 3.5 feet</h3>
  <p class="clamp-3">Woven and embroidered by artisans in the Neelum valley over six weeks. Each shawl is unique, so the pattern may vary slightly from the photos. Dry clean only, store folded in a cotton bag, and keep away from direct sunlight to protect the natural dyes.</p>
</article>
```

### Stop long URLs breaking the layout

overflow-wrap: anywhere lets long links, emails and tokens wrap inside narrow cards instead of overflowing.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#break-long-words) · [Demo page](tricks/break-long-words.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap)

```css
.bw-box {
  width: 200px;
  max-width: 100%;
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid color-mix(in srgb, CanvasText 25%, Canvas);
  border-radius: 8px;
  font-size: 0.9rem;
}

.wrap-anywhere {
  overflow-wrap: anywhere;
}

/* For running text in a known language, hyphens look nicer */
.hyphenate {
  hyphens: auto;
}
```

```html
<div class="bw-box">Default: https://example.com/products/category/very-long-product-slug-that-never-ends</div>
<div class="bw-box wrap-anywhere">overflow-wrap: anywhere: https://example.com/products/category/very-long-product-slug-that-never-ends</div>
<p class="demo-note">anywhere also lets min-content shrink, so the text wraps inside flex and grid items too, which break-word does not.</p>
```

### Aligned numbers with tabular-nums

font-variant-numeric: tabular-nums gives every digit the same width, so prices and totals line up in tables and counters stop jiggling.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#tabular-nums) · [Demo page](tricks/tabular-nums.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)

```css
.tn-table {
  border-collapse: collapse;
  font-size: 0.95rem;
}

.tn-table th,
.tn-table td {
  padding: 4px 12px;
  border-bottom: 1px solid color-mix(in srgb, CanvasText 12%, Canvas);
  text-align: end;
}

.tn-table th:first-child,
.tn-table td:first-child {
  text-align: start;
}

.tn-table .tabular {
  font-variant-numeric: tabular-nums;
}
```

```html
<table class="tn-table">
  <thead>
    <tr><th>Item</th><th>Default</th><th>tabular-nums</th></tr>
  </thead>
  <tbody>
    <tr><td>Biryani</td><td>Rs 1,111.10</td><td class="tabular">Rs 1,111.10</td></tr>
    <tr><td>Nihari</td><td>Rs 888.80</td><td class="tabular">Rs 888.80</td></tr>
    <tr><td>Karahi</td><td>Rs 2,047.50</td><td class="tabular">Rs 2,047.50</td></tr>
  </tbody>
</table>
```

### Full-height sections with dvh

100dvh follows the visible viewport on phones, so a full-height hero is not hidden behind the browser toolbar like 100vh.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#dynamic-viewport-units) · [Demo page](tricks/dynamic-viewport-units.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/length)

```css
.hero-dvh {
  /* Fallback first for old browsers, then the dynamic unit */
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-content: center;
  gap: 6px;
  padding: 16px;
  border-radius: 12px;
  background: linear-gradient(160deg, #0d9488, #6366f1);
  color: #fff;
  text-align: center;
}

.hero-dvh h2 {
  margin: 0;
}

.hero-dvh p {
  margin: 0;
  max-width: 40ch;
}
```

```html
<section class="hero-dvh">
  <h2>Full height, minus the toolbar</h2>
  <p>svh is the small viewport (toolbar shown), lvh the large one (toolbar hidden) and dvh switches between them as the toolbar moves.</p>
</section>
```

## Selectors and cascade

The parent selector, nesting, layers and form states without JavaScript.

### The :has() parent selector

Style an element based on what it contains: cards with an image, labels with a checked box, forms with an invalid field.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#has-selector) · [Demo page](tricks/has-selector.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:has)

```css
.has-card {
  display: grid;
  gap: 10px;
  margin-bottom: 10px;
  padding: 12px;
  border-radius: 10px;
  background: color-mix(in srgb, CanvasText 6%, Canvas);
}

/* Only cards that contain a thumbnail get two columns */
.has-card:has(.thumb) {
  grid-template-columns: 64px 1fr;
  align-items: center;
}

.thumb {
  aspect-ratio: 1;
  border-radius: 8px;
  background: linear-gradient(135deg, #f59e0b, #db2777);
}

.option {
  display: flex;
  gap: 8px;
  margin-top: 6px;
  padding: 8px 10px;
  border: 1px solid color-mix(in srgb, CanvasText 20%, Canvas);
  border-radius: 8px;
  cursor: pointer;
}

/* Highlight the label whose checkbox is ticked */
.option:has(input:checked) {
  border-color: #0d9488;
  background: color-mix(in srgb, #0d9488 12%, Canvas);
}
```

```html
<article class="has-card">
  <div class="thumb" role="img" aria-label="Thumbnail"></div>
  <p>This card has a thumbnail, so it switches to two columns.</p>
</article>
<article class="has-card">
  <p>This card has no thumbnail and stays a single column.</p>
</article>
<label class="option"><input type="checkbox" checked> Cash on delivery</label>
<label class="option"><input type="checkbox"> Gift wrap</label>
```

### :is() and :where() for shorter selectors

Group selectors without repeating yourself. :where() adds zero specificity, ideal for defaults that are easy to override.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#is-where) · [Demo page](tricks/is-where.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:where)

```css
/* Instead of .prose h2, .prose h3, .prose h4 { ... } */
:where(.prose) :is(h2, h3, h4) {
  margin: 0.8em 0 0.3em;
  line-height: 1.2;
}

/* Zero specificity default: a list with role="list" loses its bullets */
:where(ul, ol)[role="list"] {
  padding: 0;
  list-style: none;
}

/* Any later rule wins over the :where() default, even with one class */
.prose .accent {
  color: #0d9488;
}
```

```html
<div class="prose">
  <h2>Shipping</h2>
  <ul role="list">
    <li>Free delivery in Karachi above Rs 3,000</li>
    <li>Two to four days to other cities</li>
  </ul>
  <h3 class="accent">Returns</h3>
  <p>Seven day returns on unused items.</p>
</div>
```

### Keyboard-only focus rings

:focus-visible shows a clear focus ring for keyboard users without showing it on every mouse click. Never remove focus outlines entirely.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#focus-visible) · [Demo page](tricks/focus-visible.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)

```css
.fv-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.fv-row button {
  padding: 8px 16px;
  border: 0;
  border-radius: 8px;
  background: #0d9488;
  color: #fff;
  cursor: pointer;
}

.fv-row button:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 3px;
}
```

```html
<div class="fv-row">
  <button type="button">Add to cart</button>
  <button type="button">Buy now</button>
  <button type="button">Save</button>
</div>
<p class="demo-note">Click a button: no ring. Press Tab: an amber ring shows where you are.</p>
```

### Friendly form validation with :user-invalid

Show errors only after the user has interacted with a field, not on page load, using the browser's built-in validation.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#user-invalid) · [Demo page](tricks/user-invalid.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid)

```css
.uv label {
  display: block;
  margin-top: 10px;
  font-weight: 600;
}

.uv input {
  width: 100%;
  max-width: 320px;
  margin-top: 4px;
  padding: 8px 10px;
  border: 2px solid color-mix(in srgb, CanvasText 25%, Canvas);
  border-radius: 8px;
  background: Canvas;
  color: CanvasText;
}

.uv input:user-invalid {
  border-color: #dc2626;
}

.uv input:user-valid {
  border-color: #16a34a;
}

.uv .error {
  display: none;
  margin: 4px 0 0;
  color: #dc2626;
  font-size: 0.85rem;
}

.uv input:user-invalid + .error {
  display: block;
}
```

```html
<form class="uv" novalidate>
  <label for="uv-email">Email</label>
  <input id="uv-email" type="email" required placeholder="you@example.com">
  <p class="error">Enter an email address like you@example.com.</p>

  <label for="uv-cnic">CNIC</label>
  <input id="uv-cnic" required pattern="\d{5}-\d{7}-\d" placeholder="42101-1234567-1">
  <p class="error">Use the format 12345-1234567-1.</p>
</form>
```

### Native CSS nesting

Nest rules, pseudo-classes and media queries inside a component block, like Sass, with no build step.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#nesting) · [Demo page](tricks/nesting.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting)

```css
.nest-card {
  padding: 12px 14px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: color-mix(in srgb, CanvasText 6%, Canvas);

  h3 {
    margin: 0 0 4px;
    font-size: 1.05rem;
  }

  p {
    margin: 0;
  }

  &:hover {
    border-color: #6366f1;
  }

  .nest-tag {
    color: #6366f1;
    font-weight: 600;
  }

  @media (min-width: 480px) {
    display: flex;
    gap: 16px;
    align-items: baseline;
  }
}
```

```html
<article class="nest-card">
  <h3>Nested rules</h3>
  <p>Hover me. The heading, paragraph, hover and media query all live inside <span class="nest-tag">.nest-card</span>.</p>
</article>
```

### Cascade layers with @layer

Decide the order of reset, base, component and utility styles up front, so a later layer always wins regardless of selector specificity.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#cascade-layers) · [Demo page](tricks/cascade-layers.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)

```css
@layer base, components, utilities;

@layer base {
  .cl button {
    padding: 8px 14px;
    border-radius: 8px;
  }
}

@layer components {
  /* High specificity: two classes and an element */
  .cl button.btn.btn-primary {
    border: 0;
    background: #0d9488;
    color: #fff;
  }
}

@layer utilities {
  /* One class, but a later layer, so it still wins */
  .bg-danger {
    background: #dc2626;
  }
}
```

```html
<div class="cl">
  <button type="button" class="btn btn-primary">Primary</button>
  <button type="button" class="btn btn-primary bg-danger">Primary + .bg-danger</button>
</div>
<p class="demo-note">Unlayered styles beat every layer, which makes layers a safe way to bring in third-party CSS below your own.</p>
```

### Zebra stripes that survive filtering

:nth-child(even of :not(.sold)) counts only the rows that match a selector, so stripes stay correct when rows are hidden.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#nth-child-of) · [Demo page](tricks/nth-child-of.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:nth-child)

```css
.zb ul {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.zb li {
  padding: 6px 10px;
}

.zb li:nth-child(even) {
  background: color-mix(in srgb, #6366f1 14%, Canvas);
}

/* When sold out items are hidden, count only the visible ones */
.zb:has(#zb-hide:checked) li {
  background: none;
}

.zb:has(#zb-hide:checked) li.sold {
  display: none;
}

.zb:has(#zb-hide:checked) li:nth-child(even of :not(.sold)) {
  background: color-mix(in srgb, #6366f1 14%, Canvas);
}
```

```html
<div class="zb">
  <label><input type="checkbox" id="zb-hide"> Hide sold out</label>
  <ul>
    <li>Basmati rice 5 kg</li>
    <li class="sold">Desi ghee 1 kg (sold out)</li>
    <li>Red chilli powder</li>
    <li>Green tea 200 g</li>
    <li class="sold">Saffron 1 g (sold out)</li>
    <li>Rooh Afza</li>
  </ul>
</div>
```

## Colour and theming

Dark mode, tints and shades from one brand colour, and styled form controls.

### Dark mode with light-dark()

Write both theme colours in one declaration. light-dark() picks one based on the element's color-scheme, so a theme switch is one property.

**Widely available.** In every major browser since May 2024. Browsers older than that need separate prefers-color-scheme rules.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#light-dark) · [Demo page](tricks/light-dark.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark)

```css
:root {
  /* Follow the OS; set to "light" or "dark" to force a theme */
  color-scheme: light dark;
}

.ld-card {
  padding: 14px;
  border: 1px solid light-dark(#e4e4e7, #3f3a5a);
  border-radius: 10px;
  background: light-dark(#ffffff, #1e1b2e);
  color: light-dark(#18181b, #f4f4f5);
}

.ld-card .ld-badge {
  padding: 2px 8px;
  border-radius: 999px;
  background: light-dark(#ccfbf1, #134e4a);
  color: light-dark(#115e59, #99f6e4);
  font-size: 0.8rem;
}

/* Demo only: show both schemes side by side */
.force-light { color-scheme: light; }
.force-dark { color-scheme: dark; }

.ld-pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
  gap: 10px;
}
```

```html
<div class="ld-pair">
  <div class="ld-card force-light">
    <span class="ld-badge">In stock</span>
    <p>color-scheme: light</p>
  </div>
  <div class="ld-card force-dark">
    <span class="ld-badge">In stock</span>
    <p>color-scheme: dark</p>
  </div>
</div>
```

### Tints and shades with color-mix()

Build a full palette, hover states and translucent backgrounds from one brand colour variable.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#color-mix) · [Demo page](tricks/color-mix.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix)

```css
.cm {
  --brand: #0d9488;
}

.cm-row {
  display: flex;
  overflow: hidden;
  border-radius: 10px;
}

.cm-row span {
  flex: 1;
  height: 48px;
}

.cm-row span:nth-child(1) { background: color-mix(in oklab, var(--brand) 20%, white); }
.cm-row span:nth-child(2) { background: color-mix(in oklab, var(--brand) 50%, white); }
.cm-row span:nth-child(3) { background: var(--brand); }
.cm-row span:nth-child(4) { background: color-mix(in oklab, var(--brand) 70%, black); }
.cm-row span:nth-child(5) { background: color-mix(in oklab, var(--brand) 40%, black); }

.cm-btn {
  margin-top: 12px;
  padding: 8px 16px;
  border: 0;
  border-radius: 8px;
  background: var(--brand);
  color: #fff;
  cursor: pointer;
}

.cm-btn:hover {
  background: color-mix(in oklab, var(--brand), black 18%);
}

.cm-soft {
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  /* 15% brand over transparent: a tinted, see-through background */
  background: color-mix(in srgb, var(--brand) 15%, transparent);
}
```

```html
<div class="cm">
  <div class="cm-row" role="img" aria-label="Five tints and shades of the brand colour">
    <span></span><span></span><span></span><span></span><span></span>
  </div>
  <button type="button" class="cm-btn">Hover me</button>
  <p class="cm-soft">Change --brand and everything updates.</p>
</div>
```

### Relative colour syntax

Derive new colours from an existing one: change its alpha, lightness or hue with rgb(from ...) and oklch(from ...).

**Newly available.** Baseline 2024. Use color-mix() where you need older browsers.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#relative-colors) · [Demo page](tricks/relative-colors.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors)

```css
.rc {
  --brand: #6366f1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 120px), 1fr));
  gap: 8px;
}

.rc div {
  padding: 14px 10px;
  border-radius: 8px;
  font-size: 0.85rem;
}

.rc .base { background: var(--brand); color: #fff; }
.rc .alpha { background: rgb(from var(--brand) r g b / 20%); }
.rc .lighter { background: oklch(from var(--brand) calc(l + 0.2) c h); }
.rc .complement { background: oklch(from var(--brand) l c calc(h + 180)); color: #fff; }
```

```html
<div class="rc">
  <div class="base">Brand</div>
  <div class="alpha">20% alpha</div>
  <div class="lighter">Lighter</div>
  <div class="complement">Complement</div>
</div>
```

### Brand-coloured form controls

One accent-color line recolours native checkboxes, radios, range sliders and progress bars, and keeps them accessible.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#accent-color) · [Demo page](tricks/accent-color.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color)

```css
.ac {
  display: grid;
  gap: 10px;
  accent-color: #db2777;
}

.ac label {
  display: flex;
  align-items: center;
  gap: 8px;
}
```

```html
<div class="ac">
  <label><input type="checkbox" checked> Subscribe to offers</label>
  <label><input type="radio" name="ac-pay" checked> Cash on delivery</label>
  <label><input type="radio" name="ac-pay"> Card</label>
  <label>Budget <input type="range" min="0" max="100" value="60"></label>
  <label>Upload <progress max="100" value="70">70%</progress></label>
</div>
```

### Gradient text

background-clip: text paints a gradient inside the letters, with a solid colour fallback so text never disappears.

**Widely available.** Include the -webkit- prefixed property for older Safari and Chromium versions.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#gradient-text) · [Demo page](tricks/gradient-text.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip)

```css
.gt {
  margin: 0;
  font-size: clamp(1.8rem, 6vw, 3rem);
  font-weight: 800;
  line-height: 1.1;
  color: #6366f1;
}

@supports (background-clip: text) or (-webkit-background-clip: text) {
  .gt {
    background: linear-gradient(90deg, #0d9488, #6366f1, #db2777);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}
```

```html
<h2 class="gt">Made in Pakistan</h2>
```

## Motion and scrolling

Snap carousels, view transitions, scroll-linked and entry animations, done responsibly.

### Scroll-snap carousel

A swipeable carousel with snapping slides and no JavaScript, using scroll-snap-type and scroll-snap-align.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#scroll-snap) · [Demo page](tricks/scroll-snap.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap)

```css
.snap {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 80%;
  gap: 12px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  padding-bottom: 8px;
}

.snap > * {
  display: grid;
  place-items: center;
  height: 150px;
  margin: 0;
  border-radius: 12px;
  color: #fff;
  font-size: 1.2rem;
  font-weight: 700;
  scroll-snap-align: center;
}

.snap > :nth-child(1) { background: #0d9488; }
.snap > :nth-child(2) { background: #6366f1; }
.snap > :nth-child(3) { background: #db2777; }
.snap > :nth-child(4) { background: #f59e0b; }
```

```html
<div class="snap" tabindex="0" aria-label="Featured collections">
  <figure>Summer lawn</figure>
  <figure>Eid collection</figure>
  <figure>Winter shawls</figure>
  <figure>Bridal</figure>
</div>
<p class="demo-note">Swipe, scroll with Shift + wheel, or focus the strip and use the arrow keys.</p>
```

### View transitions

Animate between two DOM states with document.startViewTransition(): elements with a view-transition-name glide to their new place.

**Newly available.** Same-document view transitions are Baseline since late 2025. Without support the change happens instantly.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#view-transitions) · [Demo page](tricks/view-transitions.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)

```css
.vt-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 10px;
}

.vt-item {
  display: grid;
  place-items: center;
  height: 56px;
  border-radius: 10px;
  color: #fff;
  font-weight: 700;
}

/* Every moving element needs its own unique name */
.vt-item:nth-child(1) { view-transition-name: vt-1; background: #0d9488; }
.vt-item:nth-child(2) { view-transition-name: vt-2; background: #6366f1; }
.vt-item:nth-child(3) { view-transition-name: vt-3; background: #db2777; }
.vt-item:nth-child(4) { view-transition-name: vt-4; background: #f59e0b; }
.vt-item:nth-child(5) { view-transition-name: vt-5; background: #0284c7; }
.vt-item:nth-child(6) { view-transition-name: vt-6; background: #65a30d; }

::view-transition-group(*) {
  animation-duration: 0.4s;
}

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none;
  }
}
```

```html
<button type="button" class="demo-btn" id="vt-shuffle">Shuffle</button>
<div class="vt-grid">
  <div class="vt-item">1</div>
  <div class="vt-item">2</div>
  <div class="vt-item">3</div>
  <div class="vt-item">4</div>
  <div class="vt-item">5</div>
  <div class="vt-item">6</div>
</div>
<script>
  const grid = document.querySelector('.vt-grid');
  document.getElementById('vt-shuffle').addEventListener('click', () => {
    const shuffle = () => {
      const items = [...grid.children].sort(() => Math.random() - 0.5);
      grid.append(...items);
    };
    // Fall back to an instant update where view transitions are missing
    if (!document.startViewTransition) return shuffle();
    document.startViewTransition(shuffle);
  });
</script>
```

### Scroll-driven progress bar

animation-timeline: scroll() ties a keyframe animation to scroll position, here a reading progress bar with no JavaScript.

**Newly available.** Baseline since October 2026, when Firefox 159 added it. In older browsers the bar is simply hidden by the @supports check.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#scroll-driven-animations) · [Demo page](tricks/scroll-driven-animations.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations)

```css
.sd-scroller {
  height: 220px;
  overflow-y: auto;
  border: 1px solid color-mix(in srgb, CanvasText 20%, Canvas);
  border-radius: 10px;
}

.sd-progress {
  position: sticky;
  top: 0;
  height: 6px;
  background: #0d9488;
  transform-origin: 0 50%;
  transform: scaleX(0);
}

@supports (animation-timeline: scroll()) {
  .sd-progress {
    animation: sd-grow linear both;
    /* After the shorthand, which would reset it */
    animation-timeline: scroll(nearest block);
  }
}

@supports not (animation-timeline: scroll()) {
  .sd-progress {
    display: none;
  }
}

@keyframes sd-grow {
  to {
    transform: scaleX(1);
  }
}

.sd-scroller article {
  padding: 4px 14px;
}
```

```html
<div class="sd-scroller" tabindex="0" aria-label="Article">
  <div class="sd-progress"></div>
  <article>
    <h3>Scroll this box</h3>
    <p>The bar at the top fills as you scroll. On a real page use scroll(root) and fix the bar to the top of the viewport.</p>
    <p>Karachi is the largest city of Pakistan and its main seaport. Lahore is known for its food, gardens and Mughal architecture. Islamabad, the capital, sits at the foot of the Margalla Hills.</p>
    <p>Peshawar is one of the oldest cities in South Asia. Quetta is famous for its fruit orchards. Multan is called the city of saints and is known for its mangoes.</p>
    <p>Hyderabad is famous for its bangles. Faisalabad is a centre of the textile industry, and Sialkot exports sports goods to the world.</p>
  </article>
</div>
```

### Entry and exit animations with @starting-style

Fade and slide popovers and dialogs in and out with plain transitions, including to and from display: none.

**Newly available.** Baseline 2024. The overlay property is Chromium only and is ignored elsewhere.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#starting-style) · [Demo page](tricks/starting-style.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style)

```css
.ss-pop {
  padding: 14px 18px;
  border: 0;
  border-radius: 12px;
  background: #0d9488;
  color: #fff;
  opacity: 1;
  translate: 0 0;
  transition:
    opacity 0.25s,
    translate 0.25s,
    display 0.25s allow-discrete,
    overlay 0.25s allow-discrete;
}

/* Where it animates back to when closing */
.ss-pop:not(:popover-open) {
  opacity: 0;
  translate: 0 12px;
}

/* Where it starts from when opening */
@starting-style {
  .ss-pop:popover-open {
    opacity: 0;
    translate: 0 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ss-pop {
    transition: none;
  }
}
```

```html
<button type="button" class="demo-btn" popovertarget="ss-pop">Place order</button>
<div id="ss-pop" class="ss-pop" popover>Order placed. We will call you to confirm.</div>
<p class="demo-note">Click the button, then click outside or press Esc to close.</p>
```

### Animate custom properties with @property

Register a typed custom property so the browser can interpolate it, here to spin a conic gradient border.

**Newly available.** Baseline 2024. Without support the border is static.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#property-animation) · [Demo page](tricks/property-animation.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)

```css
@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

.pa-border {
  max-width: 320px;
  padding: 18px;
  border: 3px solid transparent;
  border-radius: 14px;
  /* Fill the padding box, paint the gradient only under the border */
  background:
    linear-gradient(Canvas, Canvas) padding-box,
    conic-gradient(from var(--angle), #0d9488, #6366f1, #db2777, #0d9488) border-box;
  animation: pa-spin 4s linear infinite;
}

@keyframes pa-spin {
  to {
    --angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pa-border {
    animation: none;
  }
}
```

```html
<div class="pa-border">
  <strong>Limited offer</strong>
  <p>A registered angle can be animated; an unregistered custom property would jump.</p>
</div>
```

### Respect prefers-reduced-motion

Add motion only for users who have not asked their system to reduce it, and keep a global safety net.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#reduced-motion) · [Demo page](tricks/reduced-motion.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

```css
.rm-track {
  padding: 8px;
  border-radius: 999px;
  background: color-mix(in srgb, CanvasText 8%, Canvas);
}

.rm-ball {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #6366f1;
}

/* Motion is opt-in: only users with no preference get the animation */
@media (prefers-reduced-motion: no-preference) {
  .rm-ball {
    animation: rm-slide 1.4s ease-in-out infinite alternate;
  }
}

@keyframes rm-slide {
  to {
    translate: min(240px, 60vw) 0;
  }
}

/* Safety net for third-party CSS */
@media (prefers-reduced-motion: reduce) {
  *,
  ::before,
  ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

```html
<div class="rm-track"><div class="rm-ball"></div></div>
<p class="demo-note">Turn on "reduce motion" in your OS settings and the ball stays still.</p>
```

### Smooth anchor scrolling under a sticky header

scroll-behavior: smooth plus scroll-margin-top so headings do not end up hidden behind a sticky header when you jump to them.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#smooth-scroll-margin) · [Demo page](tricks/smooth-scroll-margin.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top)

```css
.sm {
  height: 230px;
  overflow-y: auto;
  border: 1px solid color-mix(in srgb, CanvasText 20%, Canvas);
  border-radius: 10px;
}

@media (prefers-reduced-motion: no-preference) {
  .sm {
    scroll-behavior: smooth;
  }
}

.sm nav {
  position: sticky;
  top: 0;
  display: flex;
  gap: 12px;
  padding: 10px 12px;
  background: color-mix(in srgb, #0d9488 20%, Canvas);
}

.sm section {
  /* Leave room for the sticky nav */
  scroll-margin-top: 48px;
  min-height: 180px;
  padding: 0 12px;
}
```

```html
<div class="sm">
  <nav>
    <a href="#sm-menu">Menu</a>
    <a href="#sm-hours">Hours</a>
    <a href="#sm-contact">Contact</a>
  </nav>
  <section id="sm-menu"><h3>Menu</h3><p>Biryani, nihari, haleem and karahi.</p></section>
  <section id="sm-hours"><h3>Hours</h3><p>Open daily, 12 noon to 1 am.</p></section>
  <section id="sm-contact"><h3>Contact</h3><p>Call 0300 0000000 or message us on WhatsApp.</p></section>
</div>
```

## UI patterns

Popovers, dialogs, tooltips, glass panels and scroll containers that behave.

### Popover menus without JavaScript

The popover attribute gives you a top-layer panel with light dismiss (click outside or Esc) and full keyboard support. CSS only styles it.

**Newly available.** Baseline since January 2025, with Safari 18.3 on iOS. Older browsers show the panel inline, so keep its content useful there too.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#popover) · [Demo page](tricks/popover.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)

```css
.pv-panel {
  width: min(280px, 90vw);
  padding: 14px;
  border: 1px solid color-mix(in srgb, CanvasText 18%, Canvas);
  border-radius: 12px;
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.2);
}

.pv-panel::backdrop {
  background: rgb(0 0 0 / 0.15);
}

.pv-panel:popover-open {
  display: grid;
  gap: 8px;
}

.pv-panel h3 {
  margin: 0;
  font-size: 1rem;
}
```

```html
<button type="button" class="demo-btn" popovertarget="pv-filters">Filters</button>
<div id="pv-filters" class="pv-panel" popover>
  <h3>Filter products</h3>
  <label><input type="checkbox"> In stock</label>
  <label><input type="checkbox"> Free delivery</label>
  <button type="button" class="demo-btn" popovertarget="pv-filters" popovertargetaction="hide">Done</button>
</div>
```

### Tooltips with anchor positioning

Tie a tooltip to a button with anchor-name and position-anchor, place it with position-area, and let the browser flip it when it would overflow.

**Newly available.** Baseline since December 2026. The @supports block keeps a readable fallback below the button in older browsers.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#anchor-positioning) · [Demo page](tricks/anchor-positioning.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning)

```css
.anc {
  padding-top: 56px;
}

.anc-btn {
  anchor-name: --help-btn;
}

.anc-tip {
  position: absolute;
  position-anchor: --help-btn;
  position-area: top;
  position-try-fallbacks: flip-block;
  margin: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: CanvasText;
  color: Canvas;
  font-size: 0.85rem;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.15s;
  pointer-events: none;
}

.anc-btn:hover + .anc-tip,
.anc-btn:focus-visible + .anc-tip {
  opacity: 1;
}

@supports not (anchor-name: --a) {
  .anc-tip {
    position: static;
    display: block;
    width: max-content;
    opacity: 1;
  }
}
```

```html
<div class="anc">
  <button type="button" class="demo-btn anc-btn" aria-describedby="anc-tip">What is COD?</button>
  <span class="anc-tip" id="anc-tip" role="tooltip">Cash on delivery: pay when the parcel arrives</span>
</div>
```

### Styled modal dialog and ::backdrop

The native dialog element handles focus trapping, Esc and the top layer. Style the dimmed page behind it with ::backdrop.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#dialog-backdrop) · [Demo page](tricks/dialog-backdrop.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop)

```css
.dl-dialog {
  width: min(90vw, 340px);
  padding: 20px;
  border: 0;
  border-radius: 14px;
  background: Canvas;
  color: CanvasText;
  box-shadow: 0 20px 50px rgb(0 0 0 / 0.3);
}

.dl-dialog::backdrop {
  background: rgb(15 23 42 / 0.55);
  backdrop-filter: blur(3px);
}

.dl-dialog h3 {
  margin: 0 0 8px;
}

.dl-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}
```

```html
<button type="button" class="demo-btn" id="dl-open">Delete address</button>
<dialog class="dl-dialog" id="dl-dialog" aria-labelledby="dl-title">
  <form method="dialog">
    <h3 id="dl-title">Delete this address?</h3>
    <p>House 12, Street 4, Gulshan-e-Iqbal, Karachi</p>
    <div class="dl-actions">
      <button class="demo-btn" value="cancel">Cancel</button>
      <button class="demo-btn" value="delete">Delete</button>
    </div>
  </form>
</dialog>
<script>
  document.getElementById('dl-open').addEventListener('click', () => {
    document.getElementById('dl-dialog').showModal();
  });
</script>
```

### Frosted glass with backdrop-filter

Blur and saturate whatever is behind a translucent panel for a glass effect, with a solid fallback for older browsers.

**Newly available.** Baseline 2024. Keep the -webkit- prefix for Safari before version 18.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#backdrop-filter) · [Demo page](tricks/backdrop-filter.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)

```css
.glass-scene {
  display: grid;
  place-items: center;
  min-height: 200px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 20% 30%, #f59e0b 0 60px, transparent 61px),
    radial-gradient(circle at 75% 65%, #db2777 0 80px, transparent 81px),
    linear-gradient(135deg, #0d9488, #6366f1);
}

.glass {
  max-width: 260px;
  padding: 16px 20px;
  border: 1px solid rgb(255 255 255 / 0.45);
  border-radius: 14px;
  background: rgb(255 255 255 / 0.7);
  color: #111827;
}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .glass {
    background: rgb(255 255 255 / 0.25);
    -webkit-backdrop-filter: blur(12px) saturate(1.4);
    backdrop-filter: blur(12px) saturate(1.4);
  }
}
```

```html
<div class="glass-scene">
  <div class="glass">
    <strong>Rs 4,999</strong>
    <p>Check text contrast on glass panels: the background changes behind them.</p>
  </div>
</div>
```

### Fade the edges of a scroller with mask-image

A gradient mask fades content out at the edges of a horizontal list, hinting that there is more to scroll.

**Widely available.** Unprefixed mask-image is Baseline 2023; the -webkit- line covers older versions.

[Live demo](https://asimcreative.github.io/css-tricks-collection/#mask-fade) · [Demo page](tricks/mask-fade.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image)

```css
.mf-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 24px 10px;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 24px, #000 calc(100% - 24px), transparent);
  mask-image: linear-gradient(to right, transparent, #000 24px, #000 calc(100% - 24px), transparent);
}

.mf-scroll span {
  flex: none;
  padding: 6px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, #6366f1 18%, Canvas);
  white-space: nowrap;
}
```

```html
<div class="mf-scroll" tabindex="0" aria-label="Categories">
  <span>Clothing</span><span>Shoes</span><span>Jewellery</span><span>Home decor</span><span>Kitchen</span><span>Electronics</span><span>Books</span><span>Toys</span><span>Groceries</span>
</div>
```

### Stop scroll chaining with overscroll-behavior

overscroll-behavior: contain keeps a chat box, drawer or modal from scrolling the page behind it when you reach its end.

**Widely available.**

[Live demo](https://asimcreative.github.io/css-tricks-collection/#overscroll-contain) · [Demo page](tricks/overscroll-contain.html) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior)

```css
.oc-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
  gap: 10px;
}

.oc-panel {
  height: 150px;
  overflow-y: auto;
  padding: 8px 12px;
  border: 1px solid color-mix(in srgb, CanvasText 20%, Canvas);
  border-radius: 10px;
}

.oc-panel.contain {
  overscroll-behavior: contain;
}

.oc-panel p {
  margin: 0 0 8px;
}
```

```html
<div class="oc-row">
  <div class="oc-panel" tabindex="0" aria-label="Default panel">
    <strong>Default</strong>
    <p>Scroll to the end of this box and keep going: the page behind scrolls too.</p>
    <p>Message 1</p><p>Message 2</p><p>Message 3</p><p>Message 4</p><p>Message 5</p>
  </div>
  <div class="oc-panel contain" tabindex="0" aria-label="Contained panel">
    <strong>contain</strong>
    <p>Here the page stays put when you reach the end.</p>
    <p>Message 1</p><p>Message 2</p><p>Message 3</p><p>Message 4</p><p>Message 5</p>
  </div>
</div>
```
