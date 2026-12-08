"use client";

import { useSyncExternalStore } from "react";
import { PALETTES, currentPalette, setPalette, subscribeTheme } from "@/lib/theme";
import { cn } from "@/lib/cn";

/** Palette picker. Handy while choosing a colour direction — delete the component (and its use in Footer) once decided. */
export default function PaletteSwitch() {
  // Server snapshot is null → no pressed state in the HTML; the real value is read from <html> after hydration.
  const active = useSyncExternalStore(subscribeTheme, currentPalette, () => null);

  return (
    <div role="group" aria-label="Colour palette" className="flex items-center gap-1">
      <span className="eyebrow mr-2 text-subtle">Palette</span>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={active === p.id}
          aria-label={p.label}
          title={p.label}
          onClick={() => setPalette(p.id)}
          className="grid h-8 w-8 place-items-center rounded-full"
        >
          <span
            className={cn(
              "block h-5 w-5 rounded-full ring-offset-2 ring-offset-bg transition-shadow",
              active === p.id ? "ring-2 ring-fg" : "ring-1 ring-line-2",
            )}
            style={{ background: `conic-gradient(${p.colors[0]} 0 33.3%, ${p.colors[1]} 0 66.6%, ${p.colors[2]} 0)` }}
          />
        </button>
      ))}
    </div>
  );
}
