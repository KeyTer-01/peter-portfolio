import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Scroll to a section id (or the very top for "home"), through Lenis when it's active. */
export function scrollToId(id: string) {
  const el = id === "home" ? null : document.getElementById(id);
  if (id !== "home" && !el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el ?? 0, { duration: 1.4 });
  } else if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
