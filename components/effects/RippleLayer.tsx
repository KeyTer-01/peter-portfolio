"use client";

import { useEffect, useRef } from "react";
import { useEffectGate } from "./useEffectGate";

/** Pond-ripple canvas for the hero. Pointer input is read from the parent section. */
export default function RippleLayer() {
  const host = useRef<HTMLDivElement>(null);
  // Initialise on the first pointer/touch: the ripple only exists to answer input, so idle visitors never pay for it
  const ready = useEffectGate(host, "0px", { interaction: true });

  useEffect(() => {
    const el = host.current;
    const area = el?.parentElement;
    if (!ready || !el || !area) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import("./gl/ripple").then((m) => {
      if (!cancelled) dispose = m.mountRipple(el, area);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [ready]);

  return <div ref={host} aria-hidden className="pointer-events-none absolute inset-0 z-[15]" />;
}
