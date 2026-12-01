// Order matters: planks registers the layout primitives the ikx-* components build with.
// The CSS (tokens, planks structural, components, site) is linked from index.html.
import "@rgoussu.dev/planks";
import "./design-system/bundle.js";

type Lang = "fr" | "en";

const TITLES: Record<Lang, string> = {
  fr: "Ikanexis — Ingénierie logicielle",
  en: "Ikanexis — Software engineering",
};
const STORAGE_KEY = "ikx-lang";
const root = document.documentElement;

const isLang = (v: string | null | undefined): v is Lang => v === "fr" || v === "en";

function setLang(lang: Lang): void {
  root.dataset.lang = lang;
  root.lang = lang;
  document.title = TITLES[lang];

  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-set-lang]")) {
    b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
  }
  // Components that take their copy through attributes: data-<attr>-<lang> → <attr>.
  for (const attr of ["eyebrow", "aria-label"]) {
    for (const el of document.querySelectorAll<HTMLElement>(`[data-${attr}-${lang}]`)) {
      el.setAttribute(attr, el.getAttribute(`data-${attr}-${lang}`) ?? "");
    }
  }
  for (const m of document.querySelectorAll("ikx-maxim")) m.setAttribute("lang", lang);

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage unavailable (private mode): the choice simply isn't remembered.
  }
}

function initialLang(): Lang {
  const fromQuery = new URLSearchParams(location.search).get("lang");
  if (isLang(fromQuery)) return fromQuery;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // ignore
  }
  return (navigator.language || "fr").slice(0, 2) === "fr" ? "fr" : "en";
}

setLang(initialLang());

for (const b of document.querySelectorAll<HTMLButtonElement>("[data-set-lang]")) {
  b.addEventListener("click", () => {
    const next = b.dataset.setLang;
    if (isLang(next)) setLang(next);
  });
}

for (const el of document.querySelectorAll<HTMLElement>("[data-year]")) {
  el.textContent = String(new Date().getFullYear());
}
