"use client";

import { useEffect, useState, type RefObject } from "react";
import { canRunWebGL, passesCheapChecks } from "@/lib/capability";

/**
 * Flips to true once: the element is near the viewport AND
 *   - `interaction: false` → the browser has been idle, or
 *   - `interaction: true`  → the visitor first moves/touches the parent (late timer as fallback),
 * AND the device can run WebGL. WebGL code is only imported after this, so it never competes with
 * hydration, and the GL capability probe itself only runs at the moment of mounting.
 */
export function useEffectGate(
  ref: RefObject<Element | null>,
  rootMargin = "200px",
  { interaction = false }: { interaction?: boolean } = {},
) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !passesCheapChecks()) return;

    let near = false;
    let go = false;
    let done = false;
    const cleanups: (() => void)[] = [];
    const stop = () => {
      done = true;
      cleanups.forEach((fn) => fn());
    };
    const check = () => {
      if (done || !near || !go) return;
      stop();
      if (canRunWebGL()) setReady(true);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        check();
      },
      { rootMargin },
    );
    io.observe(el);
    cleanups.push(() => io.disconnect());

    const fire = () => {
      go = true;
      check();
    };

    if (interaction) {
      const area = el.parentElement ?? el;
      const events = ["pointermove", "pointerdown", "touchstart"] as const;
      events.forEach((e) => area.addEventListener(e, fire, { once: true, passive: true }));
      cleanups.push(() => events.forEach((e) => area.removeEventListener(e, fire)));
      const t = window.setTimeout(fire, 9000);
      cleanups.push(() => window.clearTimeout(t));
    } else {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
      const cic = window.cancelIdleCallback ?? window.clearTimeout;
      const id = ric(fire, { timeout: 2500 });
      cleanups.push(() => cic(id));
    }

    return stop;
  }, [ref, rootMargin, interaction]);

  return ready;
}
