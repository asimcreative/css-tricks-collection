# CSS Tricks Collection: 40 modern CSS techniques with live demos and copy-ready code

The CSS Tricks Collection is a free, open-source reference of 40 modern CSS techniques for front-end developers, each with a live demo and copy-ready code: container queries, `:has()`, `clamp()`, subgrid, scroll-snap, view transitions, `light-dark()`, popover, anchor positioning and more. Plain HTML and CSS, no frameworks, no build step. Built by [Muhammad Asim Saleem](https://www.asimsaleem.dev).

[![Live demo](https://img.shields.io/badge/demo-live-6d28d9)](https://asimcreative.github.io/css-tricks-collection/) [![Tricks](https://img.shields.io/badge/tricks-40-0d9488)](TRICKS.md) [![Dependencies](https://img.shields.io/badge/dependencies-0-success)](package.json) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) [![CI](https://github.com/asimcreative/css-tricks-collection/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/css-tricks-collection/actions/workflows/ci.yml)

**Live demo: https://asimcreative.github.io/css-tricks-collection/**

**Get the code:** `git clone https://github.com/asimcreative/css-tricks-collection.git` (no dependencies to install).

Prefer reading on GitHub? Every snippet is also in [TRICKS.md](TRICKS.md).

![The CSS Tricks Collection page with search, category filters and live demo cards for container queries, subgrid and responsive grids](docs/screenshot.png)

## Features

- **40 techniques in 6 categories**: layout, typography and sizing, selectors and cascade, colour and theming, motion and scrolling, and UI patterns.
- **A live demo for each one.** Every demo is its own small HTML page in [`tricks/`](tricks), shown in the page in a frame, so you can resize it, open it on its own, or view its source.
- **Copy CSS and Copy HTML buttons.** The code you copy is read straight from the demo page, so what you copy is exactly what you see running.
- **Browser support at a glance.** Each trick is marked Widely available, Newly available or Limited support, with a note on fallbacks and a link to MDN.
- **Fallbacks included.** Limited-support features, and those that only just reached every browser, ship with an `@supports` fallback, and every animation has a `prefers-reduced-motion` rule.
- **Search and filters.** Search by name, property or use (`:has`, `carousel`, `dark mode`), filter by category or support level, press `/` to jump to the search box, and share a link straight to a trick (`#container-queries`).
- **Light and dark.** The page and every demo follow your system theme, and the toggle switches them together.
- **No third-party requests.** No CDN, web fonts, cookies or analytics. A test fails if any file tries to load something from another origin.

## The tricks

| Category | Tricks |
| --- | --- |
| Layout | Container queries, subgrid, responsive grid with `auto-fit` + `minmax()`, centring with grid, `aspect-ratio`, logical properties for RTL, sticky headers, `grid-template-areas` |
| Typography and sizing | Fluid type with `clamp()`, readable width with `min()`, `text-wrap: balance`, single and multi-line ellipsis, breaking long URLs, `tabular-nums`, `dvh` units |
| Selectors and cascade | `:has()`, `:is()` and `:where()`, `:focus-visible`, `:user-invalid`, native nesting, `@layer`, `:nth-child(of S)` |
| Colour and theming | `light-dark()`, `color-mix()`, relative colours, `accent-color`, gradient text |
| Motion and scrolling | Scroll-snap carousel, view transitions, scroll-driven animations, `@starting-style`, `@property`, `prefers-reduced-motion`, smooth scrolling with `scroll-margin` |
| UI patterns | Popover, anchor positioning, `<dialog>` and `::backdrop`, `backdrop-filter`, `mask-image` fades, `overscroll-behavior` |

The examples use local details where they fit: prices in rupees, Pakistani city names, a CNIC field for form validation and an Urdu card for the right-to-left demo.

## Example

Container queries let a card change layout based on the space it has, not the window:

```css
.cq-wrap {
  container: card / inline-size;
}

@container card (min-width: 420px) {
  .cq-card {
    grid-template-columns: 140px 1fr;
  }
}
```

And `:has()` styles a parent based on its children, with no JavaScript:

```css
/* Highlight the label whose checkbox is ticked */
.option:has(input:checked) {
  border-color: #0d9488;
  background: color-mix(in srgb, #0d9488 12%, Canvas);
}
```

## Run locally

You need Node.js 22 or newer. There are no dependencies to install.

```bash
git clone https://github.com/asimcreative/css-tricks-collection.git
cd css-tricks-collection
npm start            # http://127.0.0.1:8080
PORT=9000 npm start  # another port
```

The preview server listens on `127.0.0.1` only, so other devices on your network cannot reach it, and it never serves dotfiles such as `.git`. To preview on a phone on the same network, run `HOST=0.0.0.0 npm start` and stop it when you are done.

Use the local server rather than opening `index.html` from disk: browsers block `fetch()` and ES modules on `file://` URLs. The demo pages in `tricks/` do open fine on their own.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Serve the site locally |
| `npm test` | Run the test suite with `node --test` |
| `npm run build` | Rebuild `TRICKS.md` from the demo pages |

The tests check that `data/tricks.json` and the demo pages match, that every demo follows the template and its CSS is balanced, that every class in a snippet has CSS behind it, that form fields are labelled, that animations respect reduced motion, that limited-support tricks have an `@supports` fallback, that search ranks sensibly, that `TRICKS.md` is current, and that no file loads anything from another origin.

## Adding a trick

1. Create `tricks/<id>.html` from an existing demo. Put the technique's CSS in `<style id="trick">` and the demo markup between `<!-- demo:start -->` and `<!-- demo:end -->`. Use system colours (`Canvas`, `CanvasText`) or your own, so the demo works in both themes.
2. Add an entry to `data/tricks.json` with `id`, `title`, `category`, `summary`, `support` (`widely`, `newly` or `limited`), a `supportNote` for anything newer, `tags`, an MDN link and a starting `height` for the frame.
3. Run `npm run build` and `npm test`.

## FAQ

### Can I use these CSS snippets in my own projects?

Yes. The code is MIT licensed; copy it into anything, commercial projects included.

### What do the support levels mean?

They follow the Baseline idea. *Widely available*: in every current major browser for about two and a half years. *Newly available*: in every current major browser, but recently. *Limited support*: missing from at least one major browser, so use it as progressive enhancement.

### Why are the demos in iframes?

Each demo is a complete page, so its CSS cannot leak into the site or into other demos, viewport units and `position: sticky` behave as they would on a real page, and you can open any demo on its own.

### Does this need a build step or a framework?

No. It is plain HTML, CSS and JavaScript modules. Node is only used for the local server, the tests and building `TRICKS.md`.

### Why does a demo look different in my browser?

Check its support level. Tricks that use a newer feature show their fallback where it is missing, which is the point: the page still works.

### Can I read the tricks without the website?

Yes. Every snippet is also in [TRICKS.md](TRICKS.md), which `npm run build` generates from `data/tricks.json` and the demo pages, and each demo is a plain HTML file in [`tricks/`](tricks).

## License

[MIT](LICENSE) © 2026 Muhammad Asim Saleem

---

Built by [Asim Saleem](https://www.asimsaleem.dev)
