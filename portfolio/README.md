# Sparsh Jain — Portfolio

A Vite + React + TypeScript + Tailwind CSS portfolio, styled after the Orafolio Framer template but filled with Sparsh's real data from this repository.

## Run locally

```bash
cd portfolio
bun install
bun run dev
```

Open http://localhost:5173.

## Build

```bash
bun run build
```

Output goes to `portfolio/dist/`.

## Structure

- `src/data/portfolio.ts` — all content (bio, skills, education, projects, links). This is the only file to edit when changing portfolio content.
- `src/pages/` — Home, About, Experience, Work, Contact pages routed with `react-router-dom`.
- `src/components/` — shared Navbar, Hero, ProjectCard, SectionHeading, Footer.
- `public/images/` — project images downloaded from the project repositories.
- `reference/` — Firecrawl snapshots of the Orafolio template pages used as design reference.

Content is sourced from `profile/`, `projects/`, and `experiences/` at the repository root. If those change, update `src/data/portfolio.ts` too.
