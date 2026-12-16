# Changelog

All notable changes to this project are documented here.

## 1.0.0 - 2026-12-16

First release.

- 40 modern CSS techniques in 6 categories: layout, typography and sizing,
  selectors and cascade, colour and theming, motion and scrolling, and UI
  patterns.
- A standalone demo page for every trick in `tricks/`, sharing a small base
  stylesheet and following the page theme.
- Main page with search, category and support filters, live demo frames that
  fit their content, Copy CSS and Copy HTML buttons, MDN links and deep links
  to each trick.
- Support levels (widely, newly, limited) with notes, `@supports` fallbacks for
  limited features and `prefers-reduced-motion` rules for animations.
- Light and dark themes and a responsive layout down to 360px.
- `TRICKS.md`, a Markdown version of every snippet built from the demo pages.
- Tests for the data and demo structure, search, the Markdown file, SEO basics
  and a check that nothing loads from another origin.
