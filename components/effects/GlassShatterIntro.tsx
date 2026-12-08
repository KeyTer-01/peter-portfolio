"use client";

import { useEffect } from "react";
import { fracture } from "@/lib/fracture";
import { passesCheapChecks } from "@/lib/capability";

export const INTRO_KEY = "pb-intro";
const BREAK_AT_MS = 900; // measured from navigation start, so a late hydration never adds waiting time

type Idle = { timeRemaining: () => number };
type IdleCb = (d: Idle) => void;
const ric: (cb: IdleCb) => number = (cb) =>
  window.requestIdleCallback
    ? window.requestIdleCallback(cb)
    : window.setTimeout(() => cb({ timeRemaining: () => 8 }), 1);
const cic = (id: number) => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id));

/**
 * First-visit-per-session intro: a frosted pane (server-rendered veil, see layout) breaks into shards.
 * Imperative DOM on purpose: it's a one-shot, and React reconciliation would only add cost.
 * The shards are built in idle-time slices (never one long task) while the veil keeps covering the page.
 */
export default function GlassShatterIntro() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "hold") return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const mobile = W < 768;
    // Cheap check only: no GPU probe during hydration. Weak devices get flat shards (no backdrop-filter).
    const lite = !passesCheapChecks();
    const impact = mobile ? { x: W * 0.5, y: H * 0.46 } : { x: W * 0.66, y: H * 0.5 };
    const shards = fracture(W, H, impact, mobile ? { rays: 5, rings: 3 } : { rays: 7, rings: 4 });

    const root = document.createElement("div");
    root.className = "glass-root";
    root.setAttribute("aria-hidden", "true");
    document.body.appendChild(root);
    html.style.overflow = "hidden";

    const etch = (x0: number, y0: number) =>
      `<div class="glass-etch" style="left:${-x0}px;top:${-y0}px;width:${W}px;height:${H}px"><span>PB</span><small>Peter Babalola</small></div>`;

    const els: HTMLDivElement[] = [];
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "glass-cracks");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const buildOne = (i: number) => {
      const s = shards[i];
      const el = document.createElement("div");
      el.className = lite ? "glass-shard lite" : "glass-shard";
      Object.assign(el.style, {
        left: `${s.x0}px`,
        top: `${s.y0}px`,
        width: `${s.w}px`,
        height: `${s.h}px`,
        clipPath: `polygon(${s.points.map(([x, y]) => `${(x - s.x0).toFixed(1)}px ${(y - s.y0).toFixed(1)}px`).join(",")})`,
        transformOrigin: `${s.cx - s.x0}px ${s.cy - s.y0}px`,
        // Anchor the tint gradient to the whole viewport so the intact pane is one seamless sheet
        backgroundSize: `${W}px ${H}px`,
        backgroundPosition: `${-s.x0}px ${-s.y0}px`,
        backgroundRepeat: "no-repeat",
      });
      // Only shards that overlap the lettering carry a copy of it
      const hitsText = s.x0 < W / 2 + 280 && s.x0 + s.w > W / 2 - 280 && s.y0 < H / 2 + 150 && s.y0 + s.h > H / 2 - 150;
      if (hitsText) el.innerHTML = etch(s.x0, s.y0);
      root.appendChild(el);
      els.push(el);

      const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      poly.setAttribute("points", s.points.map((p) => p.join(",")).join(" "));
      svg.appendChild(poly);
    };

    let built = 0;
    let idleId = 0;
    const finishBuild = () => {
      root.appendChild(svg);
      html.dataset.shards = "1"; // CSS hides the SSR veil; the shards look identical
    };
    const buildSlice = (d?: Idle) => {
      // ~a few shards per idle slice keeps every task far under 50ms even on a throttled phone
      while (built < shards.length && (!d || d.timeRemaining() > 3)) buildOne(built++);
      if (built < shards.length) idleId = ric(buildSlice);
      else finishBuild();
    };
    idleId = ric(buildSlice);

    let broke = false;
    let finishTimer = 0;
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

    const finish = () => {
      root.remove();
      html.style.overflow = "";
      html.dataset.intro = "done";
      delete html.dataset.shards;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    };

    const brk = () => {
      if (broke) return;
      broke = true;
      events.forEach((e) => window.removeEventListener(e, brk));
      cic(idleId);
      if (built < shards.length) {
        while (built < shards.length) buildOne(built++); // out of time: finish the rest right now
        finishBuild();
      }
      html.dataset.intro = "play"; // un-pauses the hero reveal underneath
      svg.classList.add("on");

      const maxD = Math.max(...shards.map((s) => Math.hypot(s.cx - impact.x, s.cy - impact.y))) || 1;
      void root.offsetWidth; // commit the intact state
      window.setTimeout(() => {
        shards.forEach((s, i) => {
          const el = els[i];
          const dx = s.cx - impact.x;
          const dy = s.cy - impact.y;
          const d = Math.hypot(dx, dy) || 1;
          const push = 140 + Math.random() * 260;
          const tx = (dx / d) * push;
          const ty = (dy / d) * push + 160 + Math.random() * 320; // gravity
          const tz = 250 + Math.random() * 650; // toward the viewer
          const rx = (Math.random() - 0.5) * 100;
          const ry = (Math.random() - 0.5) * 100;
          const rz = (Math.random() - 0.5) * 70;
          el.style.transitionDelay = `${((d / maxD) * 240).toFixed(0)}ms, ${((d / maxD) * 240 + 120).toFixed(0)}ms`;
          el.style.transform = `translate3d(${tx.toFixed(0)}px,${ty.toFixed(0)}px,${tz.toFixed(0)}px) rotateX(${rx.toFixed(0)}deg) rotateY(${ry.toFixed(0)}deg) rotateZ(${rz.toFixed(0)}deg)`;
          el.style.opacity = "0";
        });
      }, 90);
      finishTimer = window.setTimeout(finish, 1900);
    };

    events.forEach((e) => window.addEventListener(e, brk, { passive: true }));
    const timer = window.setTimeout(brk, Math.max(0, BREAK_AT_MS - performance.now()));

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(finishTimer);
      cic(idleId);
      events.forEach((e) => window.removeEventListener(e, brk));
      if (!broke) {
        // Unmounted before breaking (e.g. StrictMode re-run): put everything back for the next run
        root.remove();
        html.style.overflow = "";
        delete html.dataset.shards;
      } else {
        finish();
      }
    };
  }, []);

  return null;
}
