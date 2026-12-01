# Ikanexis site — working notes for agents

Static company website. Stack: Vite + TypeScript + `@rgoussu.dev/planks`, npm, Node ≥ 22.
No framework — keep it that way unless asked.

- **Layout in markup, look in CSS.** Compose planks elements for layout; `src/styles/theme.css`
  holds colour, type and site furniture only. Use the planks scale (`--s0`, `--s1`, …) for space.
- planks' reset clamps every element to `--measure`; opt a full-bleed element out with
  `max-inline-size: none` rather than fighting it per child.
- Links and assets must survive a non-root base path (`/site/` on GitHub Pages): use relative
  or Vite-processed URLs, never a hand-written absolute `/…` in markup Vite does not rewrite.
- Never invent company facts (offer, clients, numbers, legal details). Unknown copy stays a
  visible placeholder marked `TODO(content)`.
- Before finishing: `npm run verify` (typecheck + build) must pass.
