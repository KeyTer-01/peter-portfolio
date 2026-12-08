"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

const catDot = { 1: "bg-cat-1", 2: "bg-cat-2", 3: "bg-cat-3", 4: "bg-cat-4", 5: "bg-cat-5", 6: "bg-cat-6" } as const;

export default function ImageAccordion({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (to: number) => {
    const i = (to + projects.length) % projects.length;
    setActive(i);
    buttons.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: projects.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    move(next);
  };

  return (
    <ul className="flex h-[720px] flex-col gap-2 md:h-[560px] md:flex-row">
      {projects.map((p, i) => {
        const on = active === i;
        const panelId = `project-panel-${p.slug}`;
        return (
          <li
            key={p.slug}
            onMouseEnter={() => setActive(i)}
            className="relative min-h-0 min-w-0 overflow-hidden rounded-[4px] border border-line bg-surface transition-[flex-grow] duration-700 ease-out-expo"
            style={{ flex: `${on ? 7 : 1} 1 0%` }}
          >
            {/* Image — grayscale + dim until active. Filter is on the image only. */}
            <Image
              src={p.image}
              alt=""
              fill
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 60vw"
              className={cn(
                "object-cover object-top transition-[filter,transform] duration-700 ease-out-expo",
                on ? "scale-100 brightness-100 grayscale-0" : "scale-110 brightness-[0.4] grayscale",
              )}
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />

            {/* Header = the accessible control */}
            <button
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              aria-expanded={on}
              aria-controls={panelId}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "absolute left-0 top-0 z-10 flex items-center gap-3 p-4 text-left text-on-image",
                "md:h-full md:flex-col md:items-start md:justify-between md:py-6",
                on && "pointer-events-none md:h-auto",
              )}
            >
              <span className="flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-on-image-muted">
                <span aria-hidden className={cn("h-2 w-2 rounded-full", catDot[p.cat])} />
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "font-serif text-2xl transition-opacity duration-500 md:rotate-180 md:text-3xl md:[writing-mode:vertical-rl]",
                  on ? "opacity-0" : "opacity-100",
                )}
              >
                {p.title}
              </span>
            </button>

            {/* Panel — only focusable while active */}
            <div
              id={panelId}
              inert={!on}
              className={cn(
                "absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 from-50% to-transparent p-5 pt-20 text-on-image transition-[opacity,transform] duration-700 ease-out-expo md:p-10 md:pt-28",
                on ? "translate-y-0 opacity-100 delay-150" : "translate-y-4 opacity-0",
              )}
            >
              <p className="eyebrow mb-4 text-on-image-muted">{p.kind}</p>
              <h3 className="t-h2 text-on-image">{p.title}</h3>
              <p className="t-lead mt-3 max-w-[40ch] text-on-image">{p.headline}</p>
              <ul className="mt-6 hidden max-w-[56ch] space-y-1.5 lg:block">
                {p.highlights.slice(0, 2).map((h) => (
                  <li key={h} className="t-small flex gap-3 text-on-image-muted">
                    <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-on-image-muted" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <ul className="hidden flex-wrap gap-2 md:flex">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] text-on-image-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-3">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-full bg-main px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-on-main transition-transform hover:-translate-y-0.5"
                  >
                    Live site <ArrowUpRight size={13} aria-hidden />
                  </a>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="flex items-center gap-1.5 rounded-full border border-white/35 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:border-main hover:text-main"
                  >
                    Case study
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
