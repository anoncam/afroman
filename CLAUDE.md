# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page static fan/tribute site for Afroman's March 2026 Ohio verdict — three hand-written files (`index.html`, `styles.css`, `app.js`), no build step, no dependencies, no tests. Fonts load from Google Fonts; the YouTube embed loads from `youtube.com`. Everything else is inline SVG and CSS.

## Running locally

Any static file server works. Two common options:

- `python3 -m http.server 8000` then open `http://localhost:8000`
- `npx serve .`

Do not introduce a bundler, framework, or package manager unless the user asks — the "no-build" constraint is load-bearing for how the tweaks host integration (below) ships and edits this file.

## Architecture notes that aren't obvious from a single file

### Theming via `body[data-palette]` / `body[data-variant]`
`styles.css` defines a default palette in `:root` and three overrides as `body[data-palette="poundcake|docket|midnight"]` blocks that redefine the same CSS custom properties (`--bg`, `--accent`, `--ink`, etc.). SVGs throughout `index.html` reference these tokens directly (`fill="var(--accent)"`), so palette changes repaint illustrations, not just text. When adding new visual elements, pull colors from the tokens rather than hardcoding hex values, or they'll desync across palettes.

`data-variant="safe|bold"` is a second independent axis. Check `styles.css` for the `body[data-variant="bold"]` selectors before adding a new variant — both axes are expected to combine.

### Tweaks-panel ↔ parent-frame protocol
`app.js` implements a small postMessage contract with a parent editor that may embed this page in an iframe:

- On load, the page posts `{type: "__edit_mode_available"}` to `window.parent`.
- Parent can send `{type: "__activate_edit_mode"}` / `{type: "__deactivate_edit_mode"}` to toggle the `#tweaksPanel` UI.
- When the user clicks a palette/variant chip, the page posts `{type: "__edit_mode_set_keys", edits: {...}}` back to the parent.
- Persisted defaults live inside a sentinel-delimited block in `index.html`:
  ```js
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{ ... }/*EDITMODE-END*/;
  ```
  The parent editor rewrites the JSON between those markers. **Preserve the `EDITMODE-BEGIN` / `EDITMODE-END` comment markers exactly** — removing them breaks the editor round-trip.

### Tracklist
`app.js` holds the `TRACKS` array and renders `#tracklist` at load. Clicking a track swaps the `#ytFrame` `src` with `autoplay=1` and scrolls to `#watch`. Most tracks currently point at the same YouTube ID (`9xxK5yyecRo`) as a placeholder — updating real IDs is a data-only edit in that array.

## Conventions

- Icons and illustrations are inline SVG in `index.html` (no sprite sheet, no icon font). Keep them inline so they inherit `currentColor` / `var(--accent)`.
- Section IDs (`#verdict`, `#case`, `#suit`, `#album`, `#watch`) are load-bearing — they're both scroll targets and anchor-link destinations in the nav. Rename in all three places if you change one.
