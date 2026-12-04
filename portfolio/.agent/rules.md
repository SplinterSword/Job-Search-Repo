# rules.md — Portfolio Operating Rules

These rules bind every task inside `portfolio/`. When they conflict with root `.agent/rules.md`, these portfolio rules win for portfolio work; root rules still govern facts and external actions.

## P1 — Single content source

`portfolio/src/data/portfolio.ts` is the only place website content is defined. Components must render from it, not hard-code names, dates, metrics, links, or achievement text. When content changes, edit that file first; change components only if the data shape or rendering genuinely needs it.

## P2 — New information: read docs, update only what's relevant, follow YAGNI

When new information arrives (from the user, root repo files, or a verified external source):

1. Read this file, `portfolio/.agent/AGENT.md`, and `portfolio/.agent/skills.md`.
2. Read the relevant root career files (`profile/`, `experiences/`, `projects/`, `achievements/`, `certificates/`, `opensource/`) to verify the fact.
3. Update **only** the portfolio fields that legitimately present that fact — usually a string or array inside `portfolio.ts`.
4. Do **not** add a new page, route, section, dependency, library, image, or navigation item unless explicitly requested. `framer-motion` is the one explicitly approved animation dependency.
5. Do not speculative-build "for later". If a fact does not belong on this one-page-style portfolio, skip it.

YAGNI standard: the smallest change that makes the site accurately reflect the new, relevant fact.

## P3 — Verbatim achievement bullets

Use XYZ bullets from `experiences/*/achievements.md` exactly as written. Do not paraphrase, shorten, or "make them more web-friendly". If a bullet is too long for the design, ask before editing it.

## P4 — No fabrication

Never invent or infer names, dates, roles, companies, metrics, URLs, images, technologies, certifications, or claims. If the root data does not contain it, omit it or ask.

## P5 — Design consistency

Keep the established system:

- Responsive white nav: desktop links (Home / About / Experience · orange diamond · Works / Contact); below `md` a diamond + "Sparsh Jain" header with a hamburger dropdown containing all five links.
- Dark rounded hero cards with large heavy headings, grey body copy, orange CTA with a centered SVG arrow.
- Light project cards with local images and tech chips; images are `16/10` with `object-fit: contain` (no crop), and all cards use `h-full` to match their grid row height.
- Dark cards for flagship experiences (Cognitive Sprints, Medicoed), light cards for earlier roles.
- Tailwind theme tokens from `src/index.css` (`accent`, `ink`, `muted`).

Do not change colors, typography, spacing system, or layout without a request.

## P6 — Images stay local and small

- Store site images in `portfolio/public/images/`.
- Never hotlink external image URLs in components.
- GitHub "image" URLs in project READMEs are often demo MP4s — extract a poster frame with `ffmpeg`, save as `.jpg`, and reference that local file.
- Do not commit large video files or browser artifacts.

## P7 — Bun only

Use `bun install`, `bun run dev`, `bun run build`, and `bun.lock`. Do not introduce npm, yarn, pnpm, or a `package-lock.json`.

## P8 — Build and browser gates

After every change:

- `bun run build` must pass with zero TypeScript errors.
- If visually relevant, load the local site in Playwright and confirm the route renders with zero console errors.
- Verify changed URLs resolve to real local files or supported external links.

Do not declare success if a gate fails.

## P9 — Scope discipline

- Only touch files inside `portfolio/` unless the user explicitly asks otherwise.
- Add routes/pages only on explicit request. Current routes: `/`, `/about`, `/experience`, `/work`, `/contact`.
- Never deploy or publish without explicit approval.

## P10 — Commit hygiene

Stage only portfolio files belonging to the task. Keep commit messages short and descriptive. Never stage `node_modules/`, `dist/`, `.playwright-mcp/`, or root secrets.

## P11 — When to ask

Ask when a requested change would add structure, dependencies, or unverified facts; when root data conflicts with site data; or before any external/deploy action. Ask one focused question with concrete options.

## P12 — Keep the three portfolio agent docs current

Whenever a change affects the portfolio's structure, components, dependencies, assets, styling, routes, or workflows, update all three files that need it **in the same change**:

- `portfolio/.agent/AGENT.md` — authority, toolchain, responsibilities, tone, checklist
- `portfolio/.agent/rules.md` — operating rules
- `portfolio/.agent/skills.md` — file map, schemas, components, assets, commands, caveats

Do not leave a doc describing an older nav, image source, dependency, or layout. Documentation drift is treated as an incomplete task.
