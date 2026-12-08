"use client";

import { useEffect } from "react";

/** Lenis smooth scroll — loaded after idle, desktop + motion-OK only. */
export default function SmoothScroll() {
  useEffect(() => {
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    if (skip) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 400));

    idle(async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
      window.__lenis = lenis;
      destroy = () => {
        lenis.destroy();
        delete window.__lenis;
      };
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);
  return null;
}
