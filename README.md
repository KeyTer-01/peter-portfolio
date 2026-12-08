# Peter Babalola — Portfolio

Next.js (App Router) · TypeScript · Tailwind v4 · OGL (WebGL) · Lenis

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run analyze      # bundle treemap
```

## Editing content
All copy lives in `content/` (sourced from the CV): `site.ts` (bio, links, stats), `experience.ts`, `stack.ts`, `projects.ts`.

**Project images** are screenshots of the live sites in `assets/images/projects/` (`blacque.jpg`, `villastep.jpg`,
`shine-mfb.jpg`, `logos-and-heart.jpg`). Replace a file with the same name to update it. Villastep's dashboard is behind a
login, so its image is currently the login screen.

## Themes & palettes
Light and dark mode × five palettes (ember — default, cobalt, moss, plum, tide), each with a main, secondary and accent colour. Toggle in the nav; palette dots in the footer.
`?theme=light|dark&palette=ember|cobalt|moss|plum|tide` override for testing. Tokens are generated and contrast-checked by
`scripts/palettes.mjs`. See `CLAUDE.md` for the full design-system notes.

## Effects (see `components/effects/`)
| Effect | Where | Notes |
|---|---|---|
| Glass shatter | `GlassShatterIntro` + `lib/fracture.ts` | First visit per session. Pre-paint flag set by an inline script in `app/layout.tsx`. |
| Expanding reveal | `.rv-*` keyframes in `globals.css` | Pure CSS. Held while the glass is up. |
| Shrinking hero | `HeroStage` | Scroll → one CSS variable (`--p`). |
| Pond ripple | `RippleLayer` → `gl/ripple.ts` | Currently unmounted (kept for later). |
| Silk | `SilkLayer` → `gl/silk.ts` | Half-res, ~30fps, paused off-screen. |
| Image accordion | `components/projects/ImageAccordion.tsx` | Keyboard accessible. |

WebGL only loads after idle + near-viewport, and never with `prefers-reduced-motion`, Save-Data or low-end devices (`lib/capability.ts`).
Every effect has a static CSS fallback.
