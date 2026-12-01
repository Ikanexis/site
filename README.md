# Ikanexis — site

The Ikanexis company website, in French and English: a static site built with
[Vite](https://vite.dev) and TypeScript, styled by the **Ikanexis — Cinabre** design system
and laid out with [`@rgoussu.dev/planks`](https://www.npmjs.com/package/@rgoussu.dev/planks).
No framework.

## Develop

```bash
npm install
npm run dev        # dev server with HMR
npm run verify     # typecheck + production build (what CI runs)
npm run preview    # serve the built dist/
npm run tokens     # regenerate src/design-system/tokens.css from tokens.json
```

Requires Node ≥ 22.

## Layout

```
index.html                 the page — both languages, ikx-* components, planks layout
src/main.ts                registers planks + the ikx-* components; language switch
src/index.css              cascade order: tokens → planks structural → components → site
src/site.css               site furniture the design system has no component for
src/design-system/         vendored copy of the Cinabre design system
  README.md                the brand book — read it first
  tokens.json → tokens.css tokens (source → generated), fonts/ self-hosted (SIL OFL)
  bundle.js|css|d.ts       the ikx-* web components
public/                    favicon, touch icon, Open Graph image
scripts/tokens.mjs         tokens.json → tokens.css
.github/workflows/         verify (PRs) and deploy (GitHub Pages, opt-in)
```

## Still to fill in

Marked `TODO(content)` in `index.html`: the definitive contact address and the SIRET
(mandatory legal mention). `VITE_SITE_URL` in `.env` must match the final public URL.

## Deploy

`deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`, once enabled — see the
two steps at the top of the workflow file. The base path adapts on its own to a project page
(`/site/`) or a custom domain (`/`).
