// Registers every planks custom element (<stack-pk>, <cluster-pk>, <grid-pk>, …).
// The CSS — planks tokens/resets/structural layout and our theme — is linked from
// index.html so the page is laid out before this module runs.
import "@rgoussu.dev/planks";

for (const el of document.querySelectorAll<HTMLElement>("[data-year]")) {
  el.textContent = String(new Date().getFullYear());
}
