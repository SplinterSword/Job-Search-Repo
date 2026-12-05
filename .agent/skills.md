# skills.md — Repository Reference

Complete reference for the Job-Search-Repo workspace. Read this before making structural changes. For behavior rules see `rules.md`; for authority and tone see `AGENT.md`.

## 1. Purpose

This repository is Sparsh Jain's career data store and job-search workspace. It holds:

- a structured professional profile,
- detailed work histories with raw logs,
- project metadata plus upstream technical documentation,
- achievements, certifications, and open-source contributions,
- one-page resume templates (`base.docx` is the resume template of record; `base.typ` is a non-canonical reference),
- MCP/tool configuration for research and browser automation.

The intended output of the repo is tailored, evidence-backed job application material.

## 2. Quick facts (from `profile/`)

| Field | Value |
|---|---|
| Name | Sparsh Jain |
| Headline | Full Stack Engineer |
| Experience | 1.5 years (counted from earliest listed role, Jun 2025) |
| Phone | +91 9717791297 |
| Email | sparshj2003@gmail.com |
| LinkedIn | https://linkedin.com/in/sparsh-jain2003 |
| GitHub | https://github.com/SplinterSword |
| YouTube | https://youtube.com/@sparshjain3724 |
| Portfolio | https://job-search-repo-psi.vercel.app/ |
| Education | B.Tech, Electronics and Communication, Jaypee Institute of Information Technology, 2026, CGPA 7.74 |

The portfolio link lives in `profile/identity.yaml` and in both resume templates. Keep all three in sync when it changes.

## 3. Directory map

```
.
├── .agent/
│   ├── AGENT.md          # agent identity, authority, tools, tone
│   ├── rules.md          # binding operating rules
│   └── skills.md         # this file: complete repository reference
├── .gitignore            # ignores .secrets/ and .playwright-mcp/
├── opencode.json         # MCP servers + agent instruction file paths
├── README.md             # one-line repository purpose
├── profile/              # canonical identity, skills, summary, education
├── experiences/          # work history: index + 4 entry folders
├── projects/             # portfolio: index + 6 entry folders
├── achievements/         # index + 3 entry folders
├── certificates/         # index + 1 entry folder
├── opensource/           # index + 1 entry folder (Layer5)
├── base-resumes/         # source DOCX/PDF resumes (read-only references)
├── resumes/template/     # one-page resume templates
├── portfolio/            # Vite/React portfolio website
│   └── .agent/           # portfolio-specific AGENT.md, rules.md, skills.md
├── SplinterSword/        # nested git repo — GitHub profile README (tracked as gitlink)
├── .secrets/             # IGNORED — FIRECRAWL_API_KEY only
└── .playwright-mcp/      # IGNORED — browser snapshot artifacts
```

## 4. File inventory and purpose

### Root

| File | Purpose |
|---|---|
| `README.md` | Repository purpose statement. Update only if the repo's purpose changes. |
| `opencode.json` | MCP server configuration (`context7`, `firecrawl`, `playwright`) and `instructions` pointing to the three `.agent/` files. |
| `.gitignore` | Ignores `.secrets/` (credential) and `.playwright-mcp/` (browser artifacts). |

### `profile/` — canonical personal data

| File | Content |
|---|---|
| `identity.yaml` | Name, headline, years of experience, phone, email, `links` map (LinkedIn, GitHub, YouTube). |
| `skills.yaml` | `technical:` groups (languages, frameworks_and_libraries, databases, cloud_and_devops, ai_and_machine_learning, backend_and_architecture, other) and `non_technical:` groups (leadership, communication, collaboration). |
| `summary.md` | Two-paragraph first-person narrative: the visual-novel origin story plus current work. Human voice, not a keyword list. |
| `education.yaml` | Top-level list with one entry: degree, field, institution, graduation_year, cgpa. |

### `experiences/` — work history

`experiences/index.yaml` entries: `cognitive-sprints`, `medicoed`, `afterquery`, `outlier`.

| Folder | Files |
|---|---|
| `cognitive sprints/` | `experience.yaml`, `responsibilities.md`, `achievements.md`, `log.md` (raw 19/05/26–06/11/26 work diary) |
| `medicoed/` | `experience.yaml`, `responsibilities.md`, `achievements.md`, `log.md` (raw 77-day diary covering Medicoed and Prasha) |
| `afterquery/` | `experience.yaml`, `responsibilities.md`, `achievements.md` |
| `outlier/` | `experience.yaml`, `responsibilities.md`, `achievements.md` |

Notes:
- `cognitive sprints/` has a space in its folder name — preserve it.
- Only Cognitive Sprints and Medicoed have `log.md` and a `log_file:` field; AfterQuery and Outlier do not.
- Logs are the highest-authority source for achievements (R2/R3).

### `projects/` — portfolio

`projects/index.yaml` entries: `octogen`, `gitmarks`, `passwuts`, `eyenet`, `noise-margin-detector`, `rag-search-engine`.

| Folder | Files |
|---|---|
| `octogen/` | `project.yaml`, `README.md`, `Technical_Documentation.md` |
| `gitmarks/` | `project.yaml`, `README.md` |
| `passwuts/` | `project.yaml`, `README.md`, `Technical_Documentation.md`, `architecture-overview.drawio`, `architecture-detailed.drawio` |
| `eyenet/` | `project.yaml`, `README.md`, `Technical_Documentation.md` |
| `noise-margin-detector/` | `project.yaml`, `README.md` |
| `rag-search-engine/` | `project.yaml`, `README.md`, `architecture.drawio` |

Notes:
- READMEs and technical docs were fetched verbatim from each repo's default branch (`main`, except RAG Search Engine which uses `master`).
- Passwuts diagram filenames were cleaned up; local docs were updated to reference the new names.
- The RAG Search Engine README's YouTube link was corrected to `https://youtu.be/HEx0A5R-_Tc` (the upstream link was a duplicate of Passwuts).
- Noise Margin Detector and RAG Search Engine are not in the Master resume; they were added from their GitHub repos.

### `achievements/`

`achievements/index.yaml` entries: `agent-development-kit-hackathon`, `vidyut-25-technical-presenter`, `model-united-nations`.

Each folder has: `achievement.yaml`, `README.md`, `highlights.md`.
Highlights are XYZ-format bullets. Vidyut 25 contains the live Streamlit and GitHub links; other entries have no links.

### `certificates/`

`certificates/index.yaml` entry: `deeplearning-ai-machine-learning`.

Folder files: `certificate.yaml`, `README.md`, `achievements.md`.
The certificate covers three DeepLearning.AI courses on Coursera with completion dates and durations, verified from the share URLs. Course titles containing `:` are quoted in YAML.

### `opensource/`

`opensource/index.yaml` entry: `layer5`.

Folder files: `contribution.yaml`, `README.md`, `achievements.md`.
`contribution.yaml` lists four merged Layer5 PRs (#1181, #7002, #6762, #7107) with repos, merge dates, categories, technologies, descriptions, and source URLs.

### `base-resumes/` — read-only source material

| File | Notes |
|---|---|
| `docs/Sparsh_Jain_Master_Resume.docx` | Full resume, ~1,596 words, multi-page. Source of most structured data. Hyperlinks extracted from its OOXML relationships. |
| `docs/Sparsh_Jain_Resume.docx` | Shorter ~775-word resume. |
| `docs/Sparsh_Jain_Resume_Octogen.docx` | Shorter ~759-word one-page resume; visual basis for both templates. |
| `Sparsh_Jain_Resume_Ai_Rag.pdf` | Additional PDF resume. |

Treat these as sources; do not overwrite them when generating new resumes.

### `resumes/template/`

| File | Notes |
|---|---|
| `base.typ` | Non-canonical Typst reference. Do not use for final resume deliverables (R9). |
| `base.docx` | **Resume template of record** (R9). Word skeleton derived from `Sparsh_Jain_Resume_Octogen.docx`: 36 placeholder paragraphs, US Letter with 0.45in margins, Calibri run fonts, `#1B3A6B` name/headings, `#555555` contact/dates, `#1A1A1A` body, 20/9/9.5pt sizes, bold skill labels and company lines, `ListParagraph` bullets, and four sections (skills, experience ×2, projects ×3, education). Copy and fill in place; never rebuild from scratch. |

### `portfolio/` — public website

Vite + React + TypeScript + Tailwind v4 site modeled on the Orafolio template and populated from this repo's career data. Its complete reference is `portfolio/.agent/skills.md`; read `portfolio/.agent/AGENT.md` and `portfolio/.agent/rules.md` before editing it.

| File / folder | Purpose |
|---|---|
| `portfolio/.agent/` | Portfolio-specific AGENT.md, rules.md and skills.md. |
| `portfolio/src/data/portfolio.ts` | Single source of website content, generated from root `profile/`, `experiences/`, `projects/`. |
| `portfolio/src/pages/` | Home, About, Experience, Work, Contact pages with `react-router-dom`. |
| `portfolio/src/components/` | Navbar, Footer, SectionHeading, ProjectCard, ExperienceCard. |
| `portfolio/public/images/` | Local poster frames extracted from project demo videos. |
| `portfolio/reference/` | Firecrawl snapshots of the Orafolio template (design reference only). |
| `portfolio/bun.lock`, `package.json` | Bun-managed dependencies and scripts — use Bun, not npm. |

### `SplinterSword/` — GitHub profile

Nested git repo containing `README.md`, the GitHub profile surface. The parent repo tracks this directory as a gitlink (`160000`), not as regular files. Its four links must match `profile/identity.yaml`; see `rules.md` R17. When it changes, commit inside `SplinterSword/`, then stage the updated gitlink in the parent repo.

## 5. Data model and schemas

Every collection follows: **`index.yaml` + one folder per entry**. Paths in an index are relative to that collection's folder.

### Index entry shapes

```yaml
# experiences/index.yaml
experiences:
  - id: <kebab-case-id>
    name: <Display Name>
    role: <Job Title>
    path: <folder>/
    period: "Mon YYYY - Present"
    location: Remote, US
    categories: [...]
    technologies: [...]

# projects/index.yaml
projects:
  - id: <id>
    name: <Display Name>
    path: <folder>/
    categories: [...]
    technologies: [...]

# achievements/index.yaml
achievements:
  - id: <id>
    name: <Display Name>
    path: <folder>/
    type: hackathon | presentation | debate | ...
    categories: [...]
    technologies: [...]

# certificates/index.yaml
certificates:
  - id: <id>
    name: <Display Name>
    issuer: <Issuer>
    platform: <Platform>
    path: <folder>/
    categories: [...]
    technologies: [...]

# opensource/index.yaml
opensource:
  - id: <id>
    name: <Display Name>
    path: <folder>/
    role: <Role>
    categories: [...]
    technologies: [...]
```

### `experience.yaml`

```yaml
id: <id>
company:
  name: <Company>
  website: null
  location:
    city: null
    country: United States
position:
  title: <Title>
  employment_type: full-time | part-time | internship
  work_mode: remote
duration:
  start_date: YYYY-MM
  end_date: YYYY-MM | null
  currently_working: true | false
description: >
  <2-4 sentence summary>
technologies:
  languages: [...]
  frontend: [...]
  backend: [...]
  databases: [...]
  infrastructure: [...]
responsibilities_file: responsibilities.md
achievements_file: achievements.md
log_file: log.md            # optional; only for experiences with a raw log
links:
  company: null
  work_samples: []
metadata:
  categories: [...]
  relevance: [...]
verification:
  status: user_confirmed
  sources: []
tags: [...]
```

`responsibilities.md` uses themed sections with bullet points. `achievements.md` uses `# Achievements` plus XYZ bullets. `log.md` is the untouched or lightly renamed raw work diary.

### `project.yaml`

```yaml
id: <id>
name: <Display Name>
description: >
  <Resume-derived or README-derived summary>
links:
  github: <URL>             # present for all projects
  live_demo: <URL>          # optional
  demo_video: <URL>         # optional
categories: [...]
technologies:               # free-form groups, e.g. languages, frontend, backend, ai, search
  <group>: [...]
documentation:
  readme: README.md
  technical: Technical_Documentation.md   # optional
  diagram: architecture.drawio            # optional
  diagrams: [...]                         # optional, multiple diagrams
verification:
  status: user_confirmed
  sources:
    - <GitHub URL>
tags: [...]
```

### `achievement.yaml`

```yaml
id: <id>
title: <Title>
event: <Event>
role: <Role>
date: "YYYY" | null
description: >
  <Summary>
links: {...}
categories: [...]
technologies: [...]
documentation:
  readme: README.md
  highlights: highlights.md
verification:
  status: user_confirmed
  sources: []
tags: [...]
```

`highlights.md` uses `# Highlights` plus XYZ bullets.

### `certificate.yaml`

```yaml
id: <id>
name: <Credential>
issuer: <Issuer>
platform: <Platform>
holder: Sparsh Jain
verification:
  status: verified
  note: <Coursera verification note>
courses:
  - id: <course-id>
    title: "<Course title; quote if it contains ':' >"
    completed_at: "YYYY-MM-DD"
    duration_hours: 25
    url: <Coursera share URL>
    description: >
      <Topics>
    skills: [...]
documentation:
  readme: README.md
  achievements: achievements.md
tags: [...]
```

### `contribution.yaml`

```yaml
id: <id>
organization: <Org>
role: <Role>
description: >
  <Summary>
links:
  organization: <URL>
  repositories: [...]
contributions:
  - id: <id>
    title: <PR title>
    repository: owner/repo
    pr_number: 1181
    url: <PR URL>
    merged_at: YYYY-MM-DD
    categories: [...]
    technologies: [...]
    description: >
      <What changed>
documentation:
  readme: README.md
  achievements: achievements.md
verification:
  status: github_merged
  sources: [<PR URLs>]
tags: [...]
```

## 6. Naming and formatting conventions

- IDs: lowercase kebab-case; must be identical in folder name, index `id`, and metadata `id` (legacy `cognitive sprints/` excepted for folder name only).
- YAML: `snake_case` keys, block lists, `>` folded scalars for descriptions, quoted strings when a value contains `: `.
- Dates: `YYYY-MM` for experience durations, `YYYY-MM-DD` for merged/completed dates, quoted strings in YAML.
- `null` means explicitly unknown/not applicable; do not use empty strings.
- Achievement files: `achievements.md` for experiences/certificates/opensource, `highlights.md` for achievements collection.
- Preserve the section order and style of existing files when adding new entries.

## 7. Workflows

### 7.1 Adding or updating any fact

1. Locate every occurrence with `grep -r` across tracked text files.
2. Update all dependent files per `rules.md` R1.
3. Validate YAML/JSON and path resolution.
4. If application content changed, regenerate/verify the resume.
5. Report the full list of changed files.

### 7.2 Adding an experience

1. `mkdir -p experiences/<id>/`
2. Create `experience.yaml` using the schema above; add `log.md` only if a raw log exists.
3. Create `responsibilities.md` (themed sections) and `achievements.md` (XYZ format) from the log.
4. Add the entry to `experiences/index.yaml`.
5. Update `profile/skills.yaml` if new technologies appear; update `profile/summary.md` if the story changes.
6. Validate and regenerate the resume from `base.docx` per R9 if needed.

### 7.3 Adding a project

1. `mkdir -p projects/<id>/`
2. Fetch `README.md` (and `Technical_Documentation.md` / diagrams if present) from the GitHub default branch via raw URLs.
3. Create `project.yaml` with links from the resume or repository.
4. Add the entry to `projects/index.yaml`.
5. Update `profile/skills.yaml` for any new technology.
6. Fix any local doc references if files were renamed.

### 7.4 Adding an achievement, certificate, or open-source entry

1. Use the corresponding schema in §5.
2. Create the folder with metadata + Markdown companions.
3. Add the index entry in the same change.
4. Write XYZ bullets using only verified metrics.
5. Update `profile/skills.yaml` or `profile/summary.md` only if genuinely relevant.

### 7.5 Generating a tailored resume

1. Read `profile/identity.yaml`, `profile/skills.yaml`, `profile/education.yaml`, and the relevant collection indexes.
2. Select the experiences/projects/achievements most relevant to the job description.
3. Mirror the job's keywords **only where supported** by existing data.
4. Copy `resumes/template/base.docx` into the application folder and fill its placeholder paragraphs in place with Python `zipfile` + `lxml`, preserving all run, paragraph and section formatting. Never use `base.typ` for a final resume.
5. Fill every slot backed by verified facts — 3 skill lines, `EXPERIENCE` with 2 companies × 7 and 8 bullets, `PROJECTS` with 3 projects × 2 bullets, `EDUCATION` — in the template's order. Omit a slot rather than invent content.
6. Respect the template's right tab stops: in experience headers, the company goes in the bold first run, role/location in the grey run **before** the `w:tab`, and dates in the run **after** it; in project headers, the project name goes in the bold navy first run, the tech stack before the `w:tab`, and link labels (`[Live Demo]`, `[Demo Video]`, `[GitHub]`, as present) inside their `w:hyperlink` runs with `  |  ` separators; in education, degree/field precede the tab and year/CGPA follow it. Never put dates or links in the first run.
7. Validate per R9: XML parses; `sectPr`, Calibri fonts, `#1B3A6B`/`#555555`/`#1A1A1A` colors, 20/9/9.5pt sizes and bullet numbering are preserved; no tables/columns/text boxes; ≤36 paragraphs; link labels remain inside `w:hyperlink` elements; content reaches near the bottom margin without overflow.
8. Export PDF and plain text from the DOCX when asked. If a DOCX renderer is available, confirm one page with `pdfinfo`; otherwise use the preserved template section properties and slot budget as the one-page gate.

### 7.6 Job-search workflow

1. Search with Firecrawl/Playwright/direct APIs; shortlist with title, company, stack fit, location, salary, URL.
2. Generate a tailored resume and cover-letter draft per shortlisted role.
3. Research contacts; output name, role, URL, relevance, outreach draft.
4. Fill forms with Playwright if asked; stop before final Submit and request approval (`rules.md` R10).

## 8. Toolchain and commands

| Need | Command / path |
|---|---|
| Resume template (canonical) | `resumes/template/base.docx` — copy and fill in place; never generate from `base.typ` (R9) |
| Build resume DOCX | Python 3 + `lxml` / `zipfile`, preserving styles, runs and section properties |
| Resume validation | XML parse + template `sectPr`/fonts/colors/bullets/slot checks per R9; if a renderer exists, `pdfinfo <out>.pdf \| grep Pages` → `1` |
| Typst CLI (non-canonical) | `~/.typst/bin/typst` — quick drafts only, not final resume deliverables |
| Validate JSON | `node -e "JSON.parse(require('fs').readFileSync('opencode.json','utf8'))"` |
| Validate YAML | `python3 -c "import yaml,sys; yaml.safe_load(open(sys.argv[1]))" <file>` |
| MCP status | `opencode mcp list` |
| Firecrawl secret | `.secrets/FIRECRAWL_API_KEY` referenced as `{file:.secrets/FIRECRAWL_API_KEY}` — never display the value |
| Playwright runtime config | `/home/splintersword/.config/opencode/playwright-mcp.json` (bundled Chromium, headed) |
| Browser artifacts | `.playwright-mcp/` (ignored) |
| Node / npm | `/usr/bin/node` v26, `/usr/bin/npm` v12, `npx` available |
| Python | Python 3.14 with `yaml` and `lxml` available |
| DOCX editing | Python `zipfile` + `lxml`, preserving styles and section properties |

## 9. Known caveats

- `opencode.json` uses V2 MCP structure: servers live under `mcp.servers`; use `disabled`, not `enabled`.
- The Firecrawl key was previously invalid/revoked and has since been replaced; only the file path is in config.
- Playwright MCP's CLI defaults to Google Chrome, which is not installed; the runtime config selects bundled Chromium instead.
- Headed mode works because the OpenCode service has `DISPLAY=:1`; if that disappears, switch to headless in the runtime config.
- General websearch integration returned HTTP 402 in this environment; use Firecrawl or direct HTTP.
- The raw experience logs are huge (43KB and 33KB) and are the source for the strongest achievements — don't summarize them away in metadata.
- `.agent/AGENT.md` is not auto-discovered by OpenCode; it is loaded via the `instructions` array in `opencode.json`. A new session may be needed after editing these files.
- Two legacy folder names contain spaces (`cognitive sprints/`); always quote them in shell commands.
- `profile/summary.md` deliberately uses a human narrative voice; do not convert it into keyword stuffing.
