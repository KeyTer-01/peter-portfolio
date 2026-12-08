"use client";

import { useEffect, useRef } from "react";

/**
 * Sticky hero that shrinks, rounds and dims as the next section slides over it.
 * Scroll → one CSS variable (--p, 0..1). All visuals live in CSS (see globals.css).
 * Only runs on roomy, motion-OK viewports; elsewhere it's a normal in-flow hero.
 */
export default function HeroStage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stage = window.matchMedia("(min-width: 768px) and (min-height: 640px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!stage.matches || calm.matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      el.style.setProperty("--p", p.toFixed(4));
      el.dataset.done = String(p >= 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-nav="home"
      className="hero-stage relative overflow-hidden stage:sticky stage:top-0 stage:z-0 stage:-mb-[100vh] stage:h-screen"
    >
      {children}
      <div aria-hidden className="hero-dim pointer-events-none absolute inset-0 z-20 bg-black" />
    </div>
  );
}
