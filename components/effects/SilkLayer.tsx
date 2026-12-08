"use client";

import { useEffect, useRef } from "react";
import { useEffectGate } from "./useEffectGate";

/** Flowing silk shader behind a section. A CSS gradient is the static fallback underneath. */
export default function SilkLayer({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const ready = useEffectGate(host, "300px");

  useEffect(() => {
    const el = host.current;
    if (!ready || !el) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import("./gl/silk").then((m) => {
      if (!cancelled) dispose = m.mountSilk(el);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [ready]);

  return (
    <div
      ref={host}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-0 overflow-hidden ${className}`}
      style={{
        // fade the top/bottom so the canvas never shows a seam against the page
        maskImage: "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)",
        background:
          "radial-gradient(60% 80% at 85% 60%, color-mix(in srgb, var(--secondary) 14%, transparent), transparent 70%), radial-gradient(40% 60% at 95% 90%, color-mix(in srgb, var(--main) 9%, transparent), transparent 70%)",
      }}
    />
  );
}
