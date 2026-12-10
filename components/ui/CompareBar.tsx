"use client";

import { useSyncExternalStore } from "react";
import PaletteSwitch from "@/components/ui/PaletteSwitch";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";

const LAYOUTS = ["box", "arch", "circle", "split"] as const;

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-hero"] });
  return () => mo.disconnect();
};

function choose(layout: string) {
  document.documentElement.dataset.hero = layout;
  try {
    localStorage.setItem("pb-hero", layout);
  } catch {}
}

/** Temporary, development-only panel for choosing a hero image layout and colour direction. Delete once decided. */
export default function CompareBar() {
  const active = useSyncExternalStore(subscribe, () => document.documentElement.dataset.hero ?? "circle", () => null);

  return (
    <details open className="fixed bottom-3 right-3 z-[1500] max-w-[calc(100vw-24px)] rounded-2xl border border-line-2 bg-surface p-3 text-fg shadow-lg">
      <summary className="eyebrow cursor-pointer">Compare</summary>
      <div className="mt-3 flex flex-col gap-3">
        <div role="group" aria-label="Image layout" className="flex flex-wrap gap-1">
          {LAYOUTS.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={active === l}
              onClick={() => choose(l)}
              className={cn("eyebrow rounded-full border px-3 py-1.5", active === l ? "border-main bg-main text-on-main" : "border-line-2")}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PaletteSwitch />
          <ThemeToggle />
        </div>
      </div>
    </details>
  );
}
