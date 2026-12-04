# skills.md — Portfolio Reference

Complete reference for the `portfolio/` subproject. Root career data and cross-project rules live in `/home/splintersword/Projects/Personal/Job-Search-Repo/.agent/`.

## 1. Purpose

This folder is a Vite + React + TypeScript + Tailwind portfolio website modeled visually on the Orafolio Framer template and populated with Sparsh Jain's real career data from the root repository.

Approved runtime dependencies: `react`, `react-dom`, `react-router-dom`, `framer-motion`. Do not add others without an explicit request.

## 2. File map

```
portfolio/
├── .agent/
│   ├── AGENT.md      # portfolio agent identity and authority
│   ├── rules.md      # portfolio-specific rules (P1-P11)
│   └── skills.md     # this reference
├── .gitignore        # node_modules/, dist/, *.local, .DS_Store
├── README.md         # how to run/build the site
├── bun.lock          # Bun lockfile — keep committed
├── index.html        # HTML shell, favicon link, meta description
├── package.json      # dependencies and scripts
├── tsconfig.json     # strict TS, bundler resolution, noEmit
├── vite.config.ts    # React + Tailwind v4 plugins, port 5173
├── public/
│   ├── favicon.svg
│   └── images/       # local .jpg assets: poster frames, YouTube thumbnail, live demo screenshot
├── reference/        # Firecrawl snapshots of the Orafolio template
└── src/
    ├── main.tsx      # BrowserRouter + StrictMode
    ├── App.tsx       # Navbar, Routes, Footer
    ├── index.css     # Tailwind v4 import + theme tokens
    ├── data/portfolio.ts
    ├── components/   # Navbar, Footer, SectionHeading, ProjectCard, ExperienceCard, Reveal
    └── pages/        # Home, About, Experience, Work, Contact
```

## 3. Content data model (`src/data/portfolio.ts`)

| Export | Shape | Source in root repo |
|---|---|---|
| `profile` | name, headline, heroTitle, heroSubtitle, email, yearsOfExperience, `about[]`, `links[]`, education object | `profile/identity.yaml`, `profile/summary.md`, `profile/education.yaml` |
| `skillGroups` | `{ title, items[] }[]` | `profile/skills.yaml` (`technical` groups) |
| `services` | `{ title, description }[]` | Derived from `profile/skills.yaml` categories |
| `highlights` | `string[]` | Selected XYZ bullets from `experiences/*/achievements.md` |
| `experiences` | `Experience[]` | `experiences/index.yaml`, each `experience.yaml`, each `achievements.md` |
| `projects` | `Project[]` | `projects/index.yaml`, each `project.yaml` |

Types:

```ts
type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  employmentType: string;
  description: string;
  technologies: string[];
  achievements: string[];
  featured?: boolean;
};

type Project = {
  id: string;
  name: string;
  description: string;
  categories: string[];
  technologies: string[];
  image?: string;
  links: { label: string; url: string }[];
};
```

`featured: true` marks Cognitive Sprints and Medicoed; they render as dark cards and appear in the Home preview.

## 4. Routes and components

| Route | Page | Purpose |
|---|---|---|
| `/` | `Home.tsx` | Dark hero, mailto CTA, about preview, condensed Experience preview, services, skills, selected projects |
| `/about` | `About.tsx` | Narrative bio, services, full skills, highlights, education |
| `/experience` | `Experience.tsx` | Full timeline of all four roles with XYZ bullets |
| `/work` | `Work.tsx` | All six projects as cards |
| `/contact` | `Contact.tsx` | Big "Let's collaborate!" hero, mailto CTA, links |

Components:
- `Navbar.tsx` — fixed desktop nav (Home/About/Experience · orange diamond · Works/Contact) and a mobile hamburger menu below `md` with diamond + "Sparsh Jain" branding; closes on route change.
- `ExperienceCard.tsx` — dark for `featured`, light otherwise; optional `compact` limits bullets to two and chips to five.
- `ProjectCard.tsx` — image or dark name panel, metadata, tech chips, external links.
- `SectionHeading.tsx` — small uppercase label with a hairline rule.
- `ArrowIcon.tsx` — inline SVG arrow used inside CTA buttons (no font dependency).
- `Reveal.tsx` — Framer Motion wrapper for first-load entrance and scroll-reveal animations; respects `useReducedMotion()`.
- `Footer.tsx` — diamond logo, profile links, email, copyright.

## 5. Styling

`src/index.css` uses Tailwind v4:

```css
@import "tailwindcss";
@theme {
  --color-accent: #f05a28;
  --color-ink: #111111;
  --color-muted: #8a8a8a;
  --font-sans: "Inter", "Helvetica Neue", Arial, sans-serif;
}
```

Custom classes: `.hero-card`, `.nav-link`, `.nav-link-active`, `.project-image`.

Design rules: white page, dark rounded cards, orange CTA/diamond, heavy tracking-tight headings, small uppercase labels, generous spacing. Do not change without a request.

### Implementation notes (latest state)

- **Images:** `.project-image` uses `aspect-ratio: 16 / 10` and `object-fit: contain` — full image visible, no crop. Hover uses `brightness-95`, not scale, to avoid re-cropping.
- **Equal heights:** all card containers use `h-full` so they stretch to the tallest card in their grid row.
- **CTA arrows:** `ArrowIcon.tsx` is an inline SVG; text glyphs are not used in buttons.
- **Navigation:** desktop links show at `md+`; mobile uses a hamburger dropdown with `aria-expanded`/`aria-controls`, closes on route change, and animates with Framer Motion while respecting reduced motion.
- **Animations:** `Reveal.tsx` handles entrance and scroll reveals via Framer Motion; `useReducedMotion()` plus a CSS media query disable motion.
- **Home hero labels:** project name pills use `whitespace-nowrap`, `bg-white/10` and extra bottom padding so they never clip.

## 6. Assets

| File | Origin |
|---|---|
| `public/images/octogen.jpg` | Poster frame from Octogen README demo video |
| `public/images/passwuts.jpg` | Poster frame from Passwuts README demo video |
| `public/images/gitmarks.jpg` | Poster frame from GitMarks README demo video |
| `public/images/eyenet.jpg` | Poster frame from EyeNet README demo video |
| `public/images/rag-search-engine.jpg` | YouTube `maxresdefault.jpg` thumbnail from the RAG Search Engine demo video |
| `public/images/noise-margin-detector.jpg` | Playwright screenshot of the live Streamlit demo |
| `public/favicon.svg` | Orange diamond mark |

All six projects now have local images. `ProjectCard` falls back to a dark name panel only if a future project has no `image` field.

## 7. Commands

| Task | Command |
|---|---|
| Install | `bun install` |
| Dev server | `bun run dev -- --host 127.0.0.1` (http://127.0.0.1:5173) |
| Build/typecheck | `bun run build` |
| Preview build | `bun run preview` |
| Visual check | Playwright MCP: navigate to local URL, snapshot/screenshot, check console errors |

## 8. Sync workflow from root data

1. Read `portfolio/.agent/rules.md` (especially P2 — YAGNI).
2. Identify the relevant root file(s): `profile/`, `experiences/`, `projects/`, `achievements/`, `certificates/`, `opensource/`.
3. Update only the corresponding export in `src/data/portfolio.ts`.
4. Copy achievement bullets verbatim; do not rewrite.
5. Do not add routes, pages, dependencies, or sections unless asked.
6. Run `bun run build`; optionally verify in the browser.
7. Report changed files and verification.

## 9. Known caveats

- GitHub `user-attachments` URLs in project READMEs served MP4 videos, not images; poster frames were extracted with `ffmpeg` and saved as `.jpg`. The RAG card uses a YouTube thumbnail, and the Noise Margin card uses a screenshot of the live Streamlit demo (which can take a minute to wake from cold start).
- Any portfolio change that affects structure, components, dependencies, assets, styling or workflows must update these three `.agent` docs in the same change (P12).
- The site is a client-side SPA; deep links work in Vite dev/preview but a production host must rewrite unknown paths to `index.html`.
- `reference/` snapshots are design notes from Firecrawl, not factual content about Sparsh.
- Root `profile/identity.yaml` intentionally has no portfolio link; don't add one without being asked.
- Playwright MCP requires the local dev server to be running; stop it after verification.
- No npm: use Bun for everything.
