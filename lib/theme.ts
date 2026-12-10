/** Theme (dark/light) and palette helpers. The first paint is handled by the inline script in app/layout.tsx. */

export const THEMES = ["dark", "light"] as const;
export type Theme = (typeof THEMES)[number];

/** colors = [main, secondary, accent] (dark-theme values, for the switcher swatches) */
export const PALETTES = [
  { id: "wine", label: "Wine & cream", colors: ["#790b13", "#fff0dc", "#790b13"] },
  { id: "sage", label: "Sage & lichen", colors: ["#789575", "#e5e8ce", "#789575"] },
  { id: "ember", label: "Ember", colors: ["#f7673b", "#d5b990", "#47d1bf"] },
  { id: "cobalt", label: "Cobalt", colors: ["#708dff", "#a2bbcd", "#fa9842"] },
  { id: "moss", label: "Moss", colors: ["#5ae2a3", "#acc5a0", "#f2a65a"] },
  { id: "plum", label: "Plum", colors: ["#b377f8", "#cca4cc", "#baeb47"] },
  { id: "tide", label: "Tide", colors: ["#36e2d7", "#a6bec9", "#f77864"] },
] as const;
export type Palette = (typeof PALETTES)[number]["id"];

const root = () => document.documentElement;

/** Briefly enable colour transitions (see `html.theming` in globals.css). */
function ease() {
  const el = root();
  el.classList.add("theming");
  window.setTimeout(() => el.classList.remove("theming"), 600);
}

export const currentTheme = (): Theme => (root().dataset.theme === "light" ? "light" : "dark");
export const currentPalette = (): Palette =>
  PALETTES.find((p) => p.id === root().dataset.palette)?.id ?? "tide";

export function setTheme(t: Theme) {
  ease();
  root().dataset.theme = t;
  try {
    localStorage.setItem("pb-theme", t);
  } catch {}
}

export function setPalette(p: Palette) {
  ease();
  root().dataset.palette = p;
  try {
    localStorage.setItem("pb-palette", p);
  } catch {}
}

/** Resolve a palette token (e.g. "--bg") to "#rrggbb" for WebGL uniforms. */
export function readColor(name: string): [number, number, number] {
  const v = getComputedStyle(root()).getPropertyValue(name).trim();
  const n = parseInt(v.slice(1, 7), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** useSyncExternalStore helpers: subscribe to <html data-theme / data-palette> changes. */
export function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-theme", "data-palette"] });
  return () => mo.disconnect();
}
