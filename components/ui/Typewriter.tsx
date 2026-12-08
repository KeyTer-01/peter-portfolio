"use client";

import { useEffect, useState } from "react";

/** Tiny typewriter. Server-renders the first word in full (no layout shift, good for SEO). */
export default function Typewriter({
  words,
  typeSpeed = 55,
  deleteSpeed = 35,
  hold = 2000,
}: {
  words: readonly string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  hold?: number;
}) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = words[0].length;
    let dir: 1 | -1 = -1; // start by deleting the pre-rendered word after a hold
    let t: ReturnType<typeof setTimeout>;

    const tick = () => {
      n += dir;
      setText(words[i].slice(0, n));
      if (dir === 1 && n === words[i].length) {
        dir = -1;
        t = setTimeout(tick, hold);
      } else if (dir === -1 && n === 0) {
        dir = 1;
        i = (i + 1) % words.length;
        t = setTimeout(tick, 300);
      } else {
        t = setTimeout(tick, dir === 1 ? typeSpeed : deleteSpeed);
      }
    };
    t = setTimeout(tick, hold + 1000);
    return () => clearTimeout(t);
  }, [words, typeSpeed, deleteSpeed, hold]);

  return (
    <span>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="ml-px animate-pulse text-accent">|</span>
    </span>
  );
}
