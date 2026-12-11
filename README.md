# Novanda Ega Arenta — Personal Portfolio

Personal portfolio website of **Novanda Ega Arenta**, an Informatics Engineering student at Universitas Negeri Surabaya (UNESA) exploring Machine Learning, Systems & Data Analysis, and AI-Assisted Software Development.

The site uses an editorial design language ("The Celestial Archive" / Savanna Editorial) with dual themes, bilingual UI (English/Indonesian), and subtle canvas/ambient effects that respect `prefers-reduced-motion`.

## Features

- **Sections** (in page order): Hero, About, Journey (Experience & Education), Projects, Certifications & Achievements, Skills, Contact.
- **Projects** — featured projects plus a collapsible archive with category filter and search; detail modal with stack, contribution, and limitations. Projects under curation show a transparent empty state instead of unverified claims.
- **Certifications & Achievements** — 21 verified credentials. The AWS Certified AI Practitioner professional certification is featured; the remaining groups (AI & Software Development Training, Cloud & AI Learning, Linux Fundamentals, Academic Teaching Assistant Recognition) sit behind an archive-style toggle with category filter and search. Each entry opens a detail modal with certificate previews (including extra pages where printed), the original PDF/PNG, and a verification link only where the certificate actually prints one.
- **Bilingual UI** — full English/Indonesian switching (persisted), including all certification content.
- **Dual theme** — dark (Savanna Obsidian) and light (Savanna Limestone), persisted with animated background redraw on toggle.
- **Effects** — flow-field terrain canvas, grain overlay, viewfinder cursor (fine-pointer devices only), scroll progress bar, ripple/spotlight micro-interactions, and scroll-reveal animations. All respect reduced-motion preferences.
- **Accessibility** — skip link, focus-trapped modals with Escape handling and focus restore, labelled icon buttons, semantic landmarks.

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19, TypeScript (strict) |
| Build | Vite 8 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, `@theme` tokens in `src/index.css`) |

No runtime services or databases — the site is fully static.

## Getting Started

Requirements: Node.js 20.19+ (22 LTS recommended, as required by Vite 8) and npm.

```bash
npm install
npm run dev      # start the Vite dev server (http://localhost:5173)
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server (`vite`, default `http://localhost:5173`) |
| `npm run build` | Type-check and build for production (`tsc -b && vite build`) → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Strict type check only (`tsc -b --noEmit`) |
| `npm run lint` | Alias for `typecheck` |

There is currently no automated test suite; `typecheck` + `build` are the validation gates.

## Project Structure

```text
public/
  images/profile.jpg          Portrait photo
  certificates/
    previews/                 Certificate preview images (WebP)
    originals/                Original certificate files (PDF/PNG)
  assets/projects/            Project screenshot thumbnails
src/
  main.tsx                    Entry point
  App.tsx                     Provider composition & section order
  index.css                   Tailwind v4 theme tokens & editorial CSS
  components/
    sections/                 Hero, About, Experience, Projects, Certifications, Skills, Contact
    layout/                   Header, Footer, BackToTop
    effects/                  TerrainCanvas, GrainOverlay, ViewfinderCursor, ScrollProgress
    ui/                       Modal (portrait / project / certification)
  contexts/                   Theme, Lang, Toast, Modal, Reveal providers
  data/                       Profile, projects, experience, education, skills, certifications
  translations/               EN/ID UI strings
  lib/                        Scroll engine, micro-effects, focus helpers, utils
  types/                      Shared TypeScript types
PORTFOLIO_CONTENT.md          Source-of-truth content (profile, projects, 21 certifications, UI labels)
```

Content rules: certificate data in `src/data/certifications.ts` mirrors `PORTFOLIO_CONTENT.md` Section 6 — credential IDs/URLs/dates appear only where printed on the certificates; nothing is invented.

## Deployment

Static build output (`dist/`) — deployable to Vercel, Netlify, or any static host:

```bash
npm run build
```

## Credits

Design & development by Novanda Ega Arenta. Certificate and project assets belong to their respective issuers and are shown for portfolio purposes.
