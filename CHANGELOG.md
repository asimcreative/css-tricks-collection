# Changelog

All notable changes to this project are documented here.

## 1.0.2 - 2026-12-21

### Fixed

- Browser support levels checked against the current Baseline data (`web-features` 3.51.0). Anchor positioning and scroll-driven animations are now "Newly available": both reached every major browser in late 2026. Popover was marked "Widely available" too early: it has been Baseline since January 2025, so it is "Newly available" until mid-2027. `TRICKS.md` rebuilt.
- The support filter disables a level that no trick has, instead of leading to an empty list.
- Filtering or searching reloaded the demo frames, because every card was moved in the page each time and moving a frame reloads it. Choosing a category and going back to "All" loaded all 40 demos again and lost their state. Cards now move only when the order changes, with `moveBefore()` where the browser has it.

## 1.0.1 - 2026-12-16

### Security

- `npm start` (scripts/serve.js) listened on all network interfaces, so anyone on the same network could read the repository, including `.git`. It now binds to `127.0.0.1` by default (`HOST=0.0.0.0` opts in to network access) and never serves paths with a dot segment such as `.git` or `.env`. New tests cover both.

## 1.0.0 - 2026-12-16

First release.

- 40 modern CSS techniques in 6 categories: layout, typography and sizing, selectors and cascade, colour and theming, motion and scrolling, and UI patterns.
- A standalone demo page for every trick in `tricks/`, sharing a small base stylesheet and following the page theme.
- Main page with search, category and support filters, live demo frames that fit their content, Copy CSS and Copy HTML buttons, MDN links and deep links to each trick.
- Support levels (widely, newly, limited) with notes, `@supports` fallbacks for limited features and `prefers-reduced-motion` rules for animations.
- Light and dark themes and a responsive layout down to 360px.
- `TRICKS.md`, a Markdown version of every snippet built from the demo pages.
- Tests for the data and demo structure, search, the Markdown file, SEO basics and a check that nothing loads from another origin.
