# Ikanexis site — working notes for agents

The Ikanexis company website (FR + EN). Stack: Vite + TypeScript + `@rgoussu.dev/planks`,
npm, Node ≥ 22. No framework — keep it that way unless asked.

## The design system comes first

The look is the **"Ikanexis — Cinabre" design system**, vendored in `src/design-system/`
(read its `README.md` before any visual work — it is the brand book):

- `tokens.json` is the source of truth; `tokens.css` is generated from it (`npm run tokens`).
  Never hand-edit `tokens.css`, never hard-code a colour, font or spacing value that has a token.
- `bundle.js` / `bundle.css` / `bundle.d.ts` are the `ikx-*` web components, copied verbatim
  from the design system. Do not edit them here: change the design system, then re-copy.
- Reach for an `ikx-*` component first (`ikx-logo`, `ikx-button`, `ikx-link`, `ikx-card`,
  `ikx-section-title`, `ikx-rule`, `ikx-maxim`, `ikx-badge`, `ikx-field`), then a planks
  element for layout, and only then `src/site.css`.
- Use the semantic tokens (`surface`, `text`, `text-muted`, `accent`, `accent-text`, `border`).
  An ink band is `data-theme="dark"` on the section — not hand-picked dark colours.
- Brand rules that bite: cinabre is never a button or surface background and never body text
  on marbre; sharp corners; rules, not shadows; Cinzel never under 20 px; the maxim appears once.
- planks' own `tokens.css` / `styles.css` are not loaded — the design system replaces them.

## Conventions

- **Bilingual in the markup.** Both languages sit side by side as `<span lang="fr">` /
  `<span lang="en">`; CSS hides the inactive one. Copy passed through an attribute uses
  `data-<attr>-fr` / `data-<attr>-en` (see `src/main.ts`). Every string needs both.
- Tone is laconic and precise (see the brand book). Never invent company facts (offer,
  clients, numbers, legal details); unknown copy stays visible and marked `TODO(content)`.
- A nested `<stack-pk>` uses its *own* space as its top margin; wrap it in a `<div>` when the
  outer stack's rhythm must hold.
- Links and assets must survive a non-root base path: relative or Vite-processed URLs only.
- Before finishing: `npm run verify` (typecheck + build) must pass.
