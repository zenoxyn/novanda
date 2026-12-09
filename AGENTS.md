# AGENTS.md

## Quick Start

| Command | Description |
|---------|-------------|
| `npm run dev`   | Start Vite dev server (`vite`). |
| `npm run build` | Full build: `tsc -b && vite build`. |
| `npm run preview` | Run preview server (`vite preview`). |
| `npm run typecheck` | `tsc -b --noEmit` (strict type check). |
| `npm run lint` | Same as typecheck (`tsc -b --noEmit`). |

## Key Files

| Path | Purpose |
|------|---------|
| `src/main.tsx` | Entry point; renders `<App />` inside `StrictMode`. |
| `src/App.tsx` | Top‑level provider composition: `ThemeProvider → LangProvider → ToastProvider → ModalProvider → RevealProvider → Portfolio`. |
| `src/contexts/ThemeContext.tsx` | Global theme (dark/light) with localStorage, canvas redraw, toast & ripple on toggle. |
| `src/contexts/LangContext.tsx` | Language (`en`/`id`) persistence and document title/description updates. |
| `src/contexts/ToastContext.tsx` | 2400 ms auto‑dismiss toast. |
| `src/contexts/ModalContext.tsx` | Portrait & project modals with focus trap & Escape handling. |
| `src/contexts/RevealContext.tsx` | Intersection‑observer reveal for `.reveal-el` (reduced‑motion aware). |
| `src/components/effects/TerrainCanvas.tsx` | Flow‑field background canvas; respects `prefers-reduced-motion` and DPR ≤ 2. |
| `src/components/effects/ViewfinderCursor.tsx` | Custom cursor only for fine‑pointer, non‑reduced‑motion. |
| `src/components/effects/GrainOverlay.tsx` | Subtle grain SVG. |
| `src/components/effects/ScrollProgress.tsx` | 2 px scroll progress bar. |
| `src/components/layout/Header.tsx` | Sticky navbar, theme & language toggles, mobile drawer. |
| `src/components/layout/Footer.tsx` | Footer with copyright, social links, email copy. |
| `src/components/layout/BackToTop.tsx` | Visible after 400 px scroll. |
| `src/components/sections/Hero.tsx` | Hero with 3D tilt, school‑jump to UNESA, portrait click‑to‑inspect. |
| `src/components/sections/About.tsx` | About paragraph word illumination, interest index, click‑to‑highlight skills. |
| `src/components/sections/Skills.tsx` | 6‑cell bento matrix, marquee conveyor belt, pinned skill pills. |
| `src/components/sections/Projects.tsx` | Project grid with curation empty state, featured/archive toggle, filter & search. |
| `src/components/sections/Experience.tsx` | Experience timeline with pinned rows & education panel. |
| `src/components/sections/Certifications.tsx` | Conditional certifications section (hidden if none). |
| `src/components/sections/Contact.tsx` | Contact with email copy, verified channels. |
| `src/data/projects.ts` | Projects data, visibility logic, `getVisibleProjects` / `splitFeaturedAndArchive`. |
| `src/data/experience.ts` | Experience entries. |
| `src/data/education.ts` | Education entries. |
| `src/data/profile.ts` | Profile data (photo path `/images/profile.jpg`, internship, contact). |
| `src/data/skills.ts` | Skill categories, logos, marquee items. |
| `src/lib/focus.ts` | `highlightSkillCategory` helper. |
| `src/lib/useMicroEffects.ts` | Global ripple + spotlight + magnetic pull (event delegation). |
| `src/lib/useScrollEngine.ts` | Single coordinated scroll handler (active section, header scrolled, back‑to‑top, parallax). |
| `src/lib/utils.ts` | Shared utils: `cn`, `prefersReducedMotion`, `pointerFine`, `clamp`. |
| `src/index.css` | Tailwind v4 `@theme` tokens, dual‑theme colour vars, all custom editorial CSS. |
| `vite.config.ts` | Vite + React plugin + `@tailwindcss/vite`. |
| `tsconfig.json / tsconfig.app.json / tsconfig.node.json` | TypeScript strict config. |

## Build & Deploy

- **Build**: `npm run build` → `dist/` static site.
- **Vercel**: Push to a git repo (or use the built `dist/` folder) and connect to Vercel; it will serve the `dist/` as a static site.
- Portrait lives at `public/images/profile.jpg` (1195×1593, 4:5). If missing, the `onError` fallback shows the monogram “NE”.

## Gotchas (PowerShell / Windows)

- `&&` not supported in scripts – use `;` or separate calls.
- `mkdir -p` fails – use `New-Item -ItemType Directory -Force -Path a, b, c`.
- Tailwind v4 colour tokens use `--color‑<name>` syntax; classes map directly (`bg-mossDeep`, `text-creamSoft`, etc.).
- `duration-250` is not a standard Tailwind token; use `duration-300` if needed.
- The original HTML **must not be modified**; all work is in `src/`.

## Known Limitations (no browser‑level verification in this environment)

- Interactive behaviour (theme toggle, canvas, cursor, marquee, scroll‑linked effects) should be manually tested in a browser.
- `public/images/profile.jpg` is a real photo; the `onError` handler still renders the “NE” monogram fallback if it is ever missing.
- PowerShell‑specific quirks listed above may affect local dev setup.
- Reduced‑motion preferences may cause some animations to be omitted; the code respects `prefers-reduced-motion`.
- The `window.__eduHighlightTimer` / `window.__nudgeMarquee` globals are used for cross‑component coordination; ensure they are not cleared prematurely.
