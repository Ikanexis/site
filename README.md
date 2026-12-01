# Ikanexis — site

The Ikanexis company website: a static site built with [Vite](https://vite.dev) and
TypeScript, laid out with [`@rgoussu.dev/planks`](https://www.npmjs.com/package/@rgoussu.dev/planks)
(light-DOM, every-layout-style web components). No framework.

## Develop

```bash
npm install
npm run dev        # dev server with HMR
npm run verify     # typecheck + production build (what CI runs)
npm run preview    # serve the built dist/
```

Requires Node ≥ 22.

## Layout

```
index.html              the page — semantic HTML, laid out with planks elements
src/main.ts             registers the planks custom elements
src/styles/index.css    cascade order: planks resets → planks structural → theme
src/styles/theme.css    the look: palette, type, header/buttons/cards
public/                 files copied as-is (favicon, …)
.github/workflows/      verify (PRs) and deploy (GitHub Pages, opt-in)
```

**Layout lives in the markup, the look lives in `theme.css`.** Reach for a planks element
(`<stack-pk>`, `<cluster-pk>`, `<grid-pk>`, `<switcher-pk>`, `<center-pk>`, …) before writing
layout CSS; spacing comes from the planks modular scale (`--s-1`, `--s0`, `--s1`, …).

## Status

Scaffold only. All copy in `index.html` is placeholder (marked `TODO(content)`), and the
palette in `theme.css` is a neutral stand-in for the real brand.

## Deploy

`deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`, once enabled — see the
two steps at the top of the workflow file. The base path adapts on its own to a project page
(`/site/`) or a custom domain (`/`).
