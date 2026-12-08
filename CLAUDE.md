@AGENTS.md

# Peter Babalola — portfolio

Single-page portfolio (+ static `/projects/[slug]` case pages). Next.js 16 App Router · React 19 · TypeScript · Tailwind v4 · OGL (WebGL) · Lenis.
**Read the version-matched Next docs in `node_modules/next/dist/docs/` before writing Next code** (see AGENTS.md); this is not the Next you remember.

## Commands
```bash
npm run dev            # http://localhost:3000 (Turbopack)
npm run build && npm start
npm run lint           # eslint .
npx tsc --noEmit
node scripts/palettes.mjs out.css   # regenerate contrast-checked palette tokens (see below)
```

## Where things live
- `content/` — **all copy**, sourced from the CV (`Peter Babalola CV.pdf`): `site.ts` (bio, links, stats, nav), `experience.ts`, `stack.ts`, `projects.ts`. Edit copy here, not in components. Server components render it; no CMS.
- `app/layout.tsx` — fonts, metadata, two inline `<head>` scripts (theme/palette, intro), shell. `app/page.tsx` composes sections.
- `components/sections/*` — Hero, About, Projects, Experience, Stack, Contact (server components). `components/layout/*` — Nav (client), Footer, SectionLabel. `components/ui/*` — Tag, Typewriter, ThemeToggle, PaletteSwitch.
- `components/effects/*` + `lib/capability.ts` — visual effects (below). `lib/theme.ts` — theme/palette helpers.

## Design system
- **Fonts** (`next/font/google`, exposed as `--font-instrument-serif/-sans`, `--font-geist-mono`): Instrument Serif = display (only weight 400 + italic exists, never add `font-light/bold` to it), Instrument Sans = body, Geist Mono = labels.
- **Type scale**: keep headings in the 32–96px range (an earlier, much larger scale overflowed the hero and was reverted). Use the utilities in `app/globals.css`: `t-display` (hero name, 52–96px), `t-h1` (contact/404, 36–56px), `t-h2` (section titles, 32–44px), `t-stat`, `t-lead`, `t-title`, `t-body` (15px), `t-small`, `eyebrow` (11px mono). Do not hand-roll font sizes in sections.
- **Colour tokens** are semantic CSS variables, switched by two attributes on `<html>`: `data-theme="dark|light"` × `data-palette="ember|cobalt|moss|plum|tide"`. Tailwind classes: `bg-bg bg-surface text-fg text-muted text-subtle border-line border-line-2`, plus the three brand colours `text-main/bg-main/text-on-main` (dominant: buttons, links, active states), `text-secondary` (supporting: italic emphasis words, labels) and `text-accent` (small pops: full stops, status dot, offset frame, rules), and `text-cat-1…6` for stack categories. **Never hardcode hex / `text-white` / `bg-black` in components** (the only intentional exceptions: `text-on-image*` for text over photos, and `bg-black` for the hero dim veil).
- The palette blocks in `globals.css` are **generated** by `scripts/palettes.mjs` (WCAG-checked: every text token (incl. main/secondary/accent) ≥ 4.7:1 on both `--bg` and `--surface`, in every palette × theme). To change a palette, edit the spec in that script, re-run, and paste the output over the `html[data-palette=…]` blocks. After any colour change re-run an axe `color-contrast` pass in all 8 combinations.
- Default: **ember**, theme follows the OS on first visit, then `localStorage` (`pb-theme`, `pb-palette`). `?theme=light|dark` and `?palette=…` override for testing/screenshots. The pre-paint script in `layout.tsx` sets the attributes so there is no flash; `html.theming` (added by `lib/theme.ts`) briefly enables colour transitions.
- `PaletteSwitch` (footer) exists so a palette can be chosen by eye. Once one is chosen, delete it from `Footer.tsx`, and keep just that palette's blocks.
- Theme-derived values that must work in every palette (`--outline`, glass tints, `--sheet-shadow`, `--dim-max`) are built from `--fg/--bg/--accent` with `color-mix`.

## Effects (all optional, all degrade to static CSS)
| Effect | Files | Notes |
|---|---|---|
| Glass shatter intro | `GlassShatterIntro.tsx`, `lib/fracture.ts`, `.intro-veil/.glass-*` CSS | First visit per session (`sessionStorage pb-intro`). Head script sets `html[data-intro="hold"]`; 4.5s failsafe. Shards are DOM + `backdrop-filter`, built in idle slices. |
| Reveal choreography | `.rv*` keyframes | Pure CSS. `.rv-free` = LCP content (headline + portrait) is never held behind the glass. |
| Shrinking hero | `HeroStage.tsx` | Scroll → one CSS var `--p`; stage variant needs ≥768×640 and motion allowed. |
| Silk | `SilkLayer.tsx`, `gl/silk.ts` | Reads `--bg/--secondary/--main` as uniforms; MutationObserver re-reads on theme/palette change. Contact + case-study header. |
| Image accordion | `projects/ImageAccordion.tsx` | `aria-expanded` buttons, arrows/Home/End, `inert` on inactive panels. |
| Pond ripple | `RippleLayer.tsx`, `gl/ripple.ts` | **Currently unmounted** (removed from Hero by request). To bring it back, render `<RippleLayer />` inside `Hero` again and give it token colours (the hero grid backdrop was removed). |

WebGL is gated (`useEffectGate` + `lib/capability.ts`): idle + near viewport + not reduced-motion/Save-Data/low-end/software renderer. `?nogl` and `?nointro` are debug switches.

## Deployment (Vercel)
- Framework preset must be **Next.js** (the project was originally Vite: clear any Build Command / Output Directory (`dist`) / Install overrides). Node 22.x or 24.x (`engines` in package.json pins ≥22). No environment variables are required.
- Canonical URL is `site.url` in `content/site.ts` (currently `https://peter-babalola.vercel.app`); it feeds metadataBase, OG tags, sitemap, robots and JSON-LD. Update it if a custom domain is added.
- Work happens on branches; pushing a branch gives a Vercel preview, merging to `main` deploys production.

## Performance budget & rules
LCP < 2s mobile, CLS < 0.05, framework JS ≈ 119 KB gz, Lighthouse mobile ≥ 95. Keep WebGL off the critical path, images through `next/image` (`priority` only for the hero portrait), no runtime CSS-in-JS.

## Gotchas
- **OGL array uniforms** (`uDrops[0]`) only resolve for plain `number[]`, not `Float32Array` — typed arrays are silently dropped.
- Headless Chrome with SwiftShader counts as a *software renderer* and is deliberately refused by the gate; test WebGL in headless `"new"` without the SwiftShader flags.
- Never put `\b` in strings written through Python/shell into source files (becomes a backspace char and breaks regexes). Scan with `grep -rlP '\x08' app components lib`.
- Chrome-only `backdrop-filter` shards are downgraded (`.lite`) on low-end devices; test the glass with `?` params off and sessionStorage cleared.
- Project images are real screenshots of the live sites (1440×1000, taken with headless Chrome). Villastep is the login screen because the app is behind auth; swap in a dashboard shot when available. Replace files in place (same filenames).
- Don't commit unless asked. `AGENTS.md` is generated by `next dev`.
