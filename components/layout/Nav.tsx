"use client";

import { useEffect, useState } from "react";
import { Briefcase, Code2, Home, Mail, Menu, Terminal, User, X } from "lucide-react";
import { nav } from "@/content/site";
import { cn } from "@/lib/cn";
import { scrollToId } from "@/lib/scroll";
import ThemeToggle from "@/components/ui/ThemeToggle";

const icons = {
  home: Home,
  about: User,
  projects: Terminal,
  experience: Briefcase,
  stack: Code2,
  contact: Mail,
} as const;

export default function Nav() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);

  // Active section via IntersectionObserver (no scroll listener / offsetTop reads)
  useEffect(() => {
    // "home" is tagged with data-nav on both the (sticky) hero and its spacer, because a stuck
    // element never changes intersection while the page scrolls past it.
    const els = [
      ...document.querySelectorAll<HTMLElement>('[data-nav="home"]'),
      ...(nav.filter((n) => n.id !== "home").map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]),
    ];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav ?? e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close on Escape + lock scroll while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      {/* Desktop rail */}
      <nav
        aria-label="Primary"
        className="fixed left-0 top-0 z-[1000] hidden h-screen w-[60px] flex-col items-center justify-center gap-1 border-r border-line bg-bg md:flex"
      >
        {nav.map((item) => {
          const Icon = icons[item.id];
          const on = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={on ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                go(item.id);
              }}
              className={cn(
                "group relative grid h-10 w-10 place-items-center rounded-md transition-colors",
                on ? "bg-main/10 text-main" : "text-muted hover:text-fg",
              )}
            >
              <Icon size={16} />
              <span className="pointer-events-none absolute left-[52px] whitespace-nowrap rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}
      <ThemeToggle className="absolute bottom-5" />
      </nav>

      {/* Mobile bar */}
      <header className="fixed inset-x-0 top-0 z-[1000] flex h-[52px] items-center justify-between border-b border-line bg-bg/90 px-5 backdrop-blur-md md:hidden">
        <span className="font-serif text-lg font-bold text-main">PB</span>
        <div className="flex items-center">
        <ThemeToggle className="h-9 w-9" />
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center text-muted"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        </div>
      </header>

      {/* Mobile overlay — circular clip-path reveal */}
      <div
        id="mobile-menu"
        inert={!open}
        className="fixed inset-0 z-[999] bg-bg transition-[clip-path] duration-700 ease-out-expo md:hidden"
        style={{
          clipPath: open
            ? "circle(150% at calc(100% - 28px) 26px)"
            : "circle(0% at calc(100% - 28px) 26px)",
        }}
      >
        <ul className="flex h-full flex-col justify-center gap-2 px-8">
          {nav.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                className={cn(
                  "flex items-baseline gap-4 py-1 font-serif text-5xl",
                  active === item.id ? "text-fg" : "text-muted",
                )}
              >
                <span className="font-mono text-xs tracking-[0.2em] text-main">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
