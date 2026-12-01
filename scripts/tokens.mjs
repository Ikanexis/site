// Generates src/design-system/tokens.css from src/design-system/tokens.json — the one
// source of truth, copied from the "Ikanexis — Cinabre" design system. Run: npm run tokens
import { readFileSync, writeFileSync } from "node:fs";

const dir = new URL("../src/design-system/", import.meta.url);
const t = JSON.parse(readFileSync(new URL("tokens.json", dir), "utf8"));
const [base, ...others] = t.color.themes.map((th) => th.id);

const faces = t.type.fonts.map(
  (f) =>
    `@font-face { font-family: "${f.family}"; font-weight: ${f.weight}; font-display: swap; src: url("./${f.file}") format("woff2"); }`,
);

const decl = (name, value) => `  --${name}: ${value};`;
const colors = (theme) =>
  t.color.tokens
    .filter((c) => theme === base || (typeof c.value === "object" && c.value[theme]))
    .map((c) => decl(c.name, typeof c.value === "string" ? c.value : (c.value[theme] ?? c.value[base])));

const root = [
  ...colors(base),
  ...Object.entries(t.type.families).map(([k, v]) => decl(`font-${k}`, v)),
  ...t.spacing.tokens.map((s) => decl(s.name, s.value)),
  ...t.radius.tokens.map((r) => decl(r.name, r.value)),
];

const css = [
  `/* ${t.name} — generated from tokens.json by scripts/tokens.mjs. Do not edit. */`,
  ...faces,
  "",
  `:root,\n[data-theme="${base}"] {\n${root.join("\n")}\n}`,
  // A theme is a scope: data-theme on any element re-points the semantic tokens below it.
  ...others.map((th) => `\n[data-theme="${th}"] {\n${colors(th).join("\n")}\n}`),
  "",
].join("\n");

writeFileSync(new URL("tokens.css", dir), css);
console.log(`tokens.css: ${root.length} tokens, ${t.type.fonts.length} font faces`);
