# skills.md — Repository Reference

Complete reference for the Job-Search-Repo workspace. Read this before making structural changes. For behavior rules see `rules.md`; for authority and tone see `AGENT.md`.

## 1. Purpose

This repository is Sparsh Jain's career data store and job-search workspace. It holds:

- a structured professional profile,
- detailed work histories with raw logs,
- project metadata plus upstream technical documentation,
- achievements, certifications, and open-source contributions,
- one-page resume template (`base.docx` is the only resume template of record),
- a canonical application tracker (`applications/applications.json`) holding every application and researched company with its status, leads, outreach drafts and demo-project ideas (R18),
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
├── applications/         # canonical tracker (applications.json, R18) + shortlist.md, resumes/, cover-letters/, references/, tracker/ (local UI)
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

### `applications/` — canonical application & lead tracker (R18)

| File / folder | Purpose |
|---|---|
| `applications.json` | **Single source of truth** for applications and researched companies. Role-centric `applications[]` (see §5): `entry_type: "role"` entries own status/history, resume path, nested `leads[]`, two `outreach_drafts` per lead and `demo_project_ideas[]`; companies with no fitting role are `entry_type: "research_only"`. There is no `leads.json` — do not recreate it. |
| `shortlist.md` | Human-readable shortlist and pipeline diary. Keep its tracker references pointing at `applications.json`; substantive status/leads live in the JSON. |
| `resumes/` | Tailored `base.docx`-derived resumes (DOCX of record, PDF copies where a form requires them). Each entry's `resume_path` points here. |
| `cover-letters/` | Tailored cover letters (`.md` source plus `.txt` where a form needs plain text). |
| `references/` | Reference sheets attached to applications (e.g. `bask-references`). |
| `tracker/` | Local Vite + React + TypeScript board for the JSON (five drag-and-drop columns, click-through detail modal). Its Vite plugin exposes `GET /api/applications`, `PATCH /api/status` and `GET /api/file` (document viewer), and writes `applications.json` atomically with one rotating `.bak`. Its detail modal opens resumes/cover letters in a viewer instead of showing paths. It has its own operating docs at `tracker/.agent/` (AGENT.md, rules.md T1–T13, skills.md) — read them before editing the app, plus its `README.md` before running it. Never deploy publicly (contains personal form data). |

Notes:
- Merged 2026-12-11 from the former `applications.json` + `leads.json` pair; statuses renamed where needed (`submitted` → `applied`, `submitted_accidental` → `applied_accidental`, `dropped_expired` → `expired`, `material_prepared` → `prepared`) with the mapping recorded here.
- All outreach drafts are unsent proposals (`outreach_status: "not_sent"`); demo-project ideas are proposals only and are **not** built by the agent (R18).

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
| `base.docx` | **Resume template of record** (R9). Word skeleton derived from `Sparsh_Jain_Resume_Octogen.docx`: 36 placeholder paragraphs, US Letter with 0.45in margins, Calibri run fonts, `#1B3A6B` name/headings, `#555555` contact/dates, `#1A1A1A` body, 20/9/9.5pt sizes, bold skill labels and company lines, `ListParagraph` bullets, and four sections (skills, experience ×2, projects ×3, education). Copy and fill in place; never rebuild from scratch. |

All Typst sources (`base.typ` and the per-resume `.typ` files) were removed on 2026-12-11. Existing PDFs remain as historical submission copies; regenerate any PDF from the canonical DOCX with `convert:pdf` (R9).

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

Every career collection follows: **`index.yaml` + one folder per entry**. Paths in an index are relative to that collection's folder. The one exception is the application tracker (`applications/applications.json`, R18), which is a single role-centric JSON file — see its schema at the end of this section.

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

### `applications/applications.json` (R18 — canonical tracker)

Role-centric: everything for a job role — company/role summaries, status, resume path, leads, outreach drafts and demo-project ideas — is nested under that role's entry in `applications[]`. Companies researched with no fitting role are `research_only` entries in the same array.

```json
{
  "meta": {
    "last_updated": "YYYY-MM-DD",
    "entry_types": ["role", "research_only"],
    "status_values": ["not_applied", "shortlisted", "prepared", "in_preparation",
      "prepared_pending_approval", "applied", "applied_accidental",
      "message_sent", "interviewing", "rejected", "accepted",
      "dropped", "expired", "skipped_by_instruction"],
    "outreach_status_values": ["not_sent", "draft_ready", "approved_to_send", "sent"]
  },
  "applications": [{
    "id": "<kebab-case-id>",
    "entry_type": "role | research_only",
    "company": "<Company>",
    "company_aliases": [],
    "company_website": "<URL or null>",
    "company_summary": "<verified summary>",
    "role_title": "<Title or null for research_only>",
    "role_summary": "<JD-derived summary or null>",
    "job_url": "<URL or null>",
    "source_board": "<Board or null>",
    "location": "<location or null>",
    "compensation_raw": "<as published or null>",
    "visa_sponsorship": "<available | not_stated | ... or null>",
    "status": "<one of meta.status_values>",
    "research_status": "<set on research_only entries, else null>",
    "prepared_at": "YYYY-MM-DD or null",
    "applied_at": "YYYY-MM-DD or null",
    "approved_by_user": true,
    "approval_note": "<approval evidence or null>",
    "resume_path": "applications/resumes/<file>.docx or null",
    "cover_letter_path": "applications/cover-letters/<file>.md or null",
    "form_answers": {},
    "value_proposition": "...",
    "open_roles": [],
    "leads": [{
      "id": "<company>-<name>",
      "name": "...", "title": "...",
      "profile_url": "...", "source_url": "...",
      "verified_at": "YYYY-MM-DD", "confidence": "high | medium | ...",
      "relevance": "...", "outreach_status": "not_sent",
      "outreach_drafts": {
        "without_demo_project": "<draft text>",
        "with_demo_project": "<draft text written as if the demo exists, with a literal [Link] placeholder; sendable only after a real build>"
      }
    }],
    "shared_lead_ids": ["<lead ids stored on a sibling entry for the same company>"],
    "demo_project_ideas": [{
      "id": "...", "gap": "...", "evidence_url": "...", "idea": "...",
      "why_it_helps": "...", "status": "idea", "repo_url": null
    }],
    "notes": "...", "next_action": "...",
    "verification": { "checked_at": "YYYY-MM-DD", "source_url": "..." }
  }]
}
```

Rules of thumb: a lead is stored in full on one entry only (prefer the submitted/active role); siblings reference it via `shared_lead_ids`. `applied` requires a confirmed submission. Demo ideas are proposals (`status: "idea"`, `repo_url: null`) — the agent does not build them unless the user explicitly authorizes it (R18).

## 6. Naming and formatting conventions

- IDs: lowercase kebab-case; must be identical in folder name, index `id`, and metadata `id` (legacy `cognitive sprints/` excepted for folder name only).
- YAML: `snake_case` keys, block lists, `>` folded scalars for descriptions, quoted strings when a value contains `: `.
- Dates: `YYYY-MM` for experience durations, `YYYY-MM-DD` for merged/completed dates, quoted strings in YAML.
- `null` means explicitly unknown/not applicable; do not use empty strings.
- Achievement files: `achievements.md` for experiences/certificates/opensource, `highlights.md` for achievements collection.
- Preserve the section order and style of existing files when adding new entries.
- Tracker (`applications/applications.json`, R18): application/entry ids and lead ids are lowercase kebab-case; `status`, `entry_type` and `outreach_status` must come from the `meta` vocabulary (`not_applied` default → `prepared` → `applied` → `interviewing` → `rejected` | `accepted`; granular states allowed); dates are ISO `YYYY-MM-DD`; `null` means unknown/not applicable; demo ideas stay `status: "idea"` with `repo_url: null` until the user builds one or explicitly authorizes the agent to. The local `applications/tracker/` UI maps granular statuses onto five board columns submission-centrically (never-submitted states, `applied`/`applied_accidental`/`message_sent`, then interviewing/rejected/accepted).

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
4. Copy `resumes/template/base.docx` into the application folder and fill its placeholder paragraphs in place with Python `zipfile` + `lxml`, preserving all run, paragraph and section formatting. Never generate from a `.typ` file.
5. Fill using only verified facts — 3 skill lines, `EXPERIENCE` with 2 companies, `PROJECTS` with 3 projects, `EDUCATION` — in the template's order. Bullet count is variable: clone or remove bullet paragraphs (exact template `ListParagraph` + `numPr` formatting) so the resume just fills one page, strongest bullets first. Never pad with unsupported claims to fill space.
6. Respect the template's right tab stops: in experience headers, the company goes in the bold first run, role/location in the grey run **before** the `w:tab`, and dates in the run **after** it; in project headers, the project name goes in the bold navy first run, the tech stack before the `w:tab`, and link labels (`[Live Demo]`, `[Demo Video]`, `[GitHub]`, as present) inside their `w:hyperlink` runs with `  |  ` separators; in education, degree/field precede the tab and year/CGPA follow it. Never put dates or links in the first run.
7. Validate per R9: XML parses; `sectPr`, Calibri fonts, `#1B3A6B`/`#555555`/`#1A1A1A` colors, 20/9/9.5pt sizes, paragraph spacing and bullet numbering are preserved; no tables/columns/text boxes; link labels remain inside `w:hyperlink` elements. Paragraph count may differ from 36 (bullets are variable) — the gate is the preserved formatting plus a rendered one-page check (`convert:pdf` → `pdfinfo` `Pages: 1`, content full to the bottom margin without overflow).
8. Export plain text from the DOCX when asked. For PDF copies (forms that reject DOCX), run `cd applications/tracker && bun run convert:pdf -- ../resumes/<name>.docx [output.pdf] [--force]` — this renders the canonical DOCX in Chromium via `docx-preview` and writes a US Letter PDF. Never use `.typ` files — all Typst sources have been removed. Confirm one page with `pdfinfo` and text parity with `pdftotext` before submitting.

### 7.6 Job-search workflow

1. Search with Firecrawl/Playwright/direct APIs; shortlist with title, company, stack fit, location, salary, URL.
2. **Study the company first (R20):** scrape/read the main website (home, about, products/services, clients/case studies, careers) and the live posting; record the source URLs in the entry. Extract specifics (what they sell, customers, stack, the problem behind the opening) and pick my usefulness angle in this order — same-field shipped experience → an existing project I can show → a proposed POC (user-built later). Product company: specific feature gap. Service/consultancy: client-delivery value (stack/domain/past comparable delivery; POC as a sample client scenario), not a forced own-product gap. No honest specific angle → record that, don't draft generically.
3. Generate a tailored resume and cover-letter draft per shortlisted role, applying the specificity gate (R20): at least one company-specific detail + one named piece of my evidence with its metric where one exists.
4. Research contacts (HR managers, recruiters, hiring managers, engineering leads, founders) with verified source URLs; output name, role, URL, relevance, outreach drafts.
5. Fill forms with Playwright if asked; stop before final Submit and request approval (`rules.md` R10).
6. Record everything in `applications/applications.json` per §7.7 in the same change — status, `resume_path`, leads, study sources, drafts and demo ideas first; never a separate leads file.

### 7.7 Recording status, leads and outreach drafts (R18)

1. **Every role/company gets one entry** in `applications[]`. Real postings are `entry_type: "role"`; researched companies with no fitting role are `entry_type: "research_only"` (`role_title: null`, `status: "not_applied"`).
2. **Status first.** Create entries as `not_applied` (or `shortlisted`/`prepared` as work progresses). On a confirmed submission — and only then — set `status: "applied"`, `applied_at`, approval fields. Accidental submissions are `applied_accidental`, recorded truthfully.
3. **Leads under the role.** Store each verified lead once, on the most relevant entry (prefer submitted/active); siblings use `shared_lead_ids`. Every lead needs `source_url`, `verified_at`, `confidence`, `relevance` — no invented contacts (R5).
4. **Two drafts per lead, in the user's format (R18).** Both follow: greeting → "I'm Sparsh Jain, a Full Stack Engineer with 1.5 years of experience." → company-need + my-evidence paragraph → gap paragraph → "Thank you for your time." + sign-off with the GitHub URL. The gap is one concrete feature derived only from stored evidence produced by the R20 study step (`demo_project_ideas[]`, else `value_proposition`/`company_summary`); for service/consultancy companies use a client-delivery angle instead of an own-product gap. Apply the R20 specificity gate before storing either draft. Without demo: "A feature like {feature} would do wonders for your platform, and I could build a small proof-of-concept for it and walk you through it live if that would be useful." With demo: "I found one feature gap in your products. It lacks {feature}. I think this feature will make your product better. I have built a small demo to show this and I would be happy to walk you through it live if that would be useful." + a standalone `[Link]` paragraph. The with-demo draft is a gated template — sendable only after a real build replaces `[Link]` with the live URL and records `repo_url`. Drafts stay `outreach_status: "not_sent"` until the user approves an actual send (R10); update the tracker the same day a message is sent.
5. **Demo ideas are proposals — do not build them.** Record evidenced gaps as `demo_project_ideas[]` with `gap` + `evidence_url` + `status: "idea"`. The agent does not scaffold, code, or create a repo/`repo_url` for a demo unless the user explicitly authorizes that build; the user builds demo projects later on their own. The with-demo draft is written as if built, with `[Link]` as a placeholder — it becomes sendable only once the user has built the demo and the live URL replaces `[Link]`.
6. **Resume path.** Set `resume_path` to the planned/used `base.docx`-derived resume and update it whenever the resume changes; the path must exist (R13).

### 7.8 Cleaning up dead applications (R19)

Only when asked, and only for `rejected` / `expired` / `dropped` / `skipped_by_instruction` entries:

1. List the exact candidates (`id`, company, role, status, `resume_path`, `cover_letter_path`) and get explicit approval naming the targets.
2. Back up `applications.json` plus every file to be deleted outside the repo, then hard-delete the approved entries and their resume/cover-letter/reference files — **only** when no remaining entry references those files.
3. Update `meta.last_updated`, repair dangling `shared_lead_ids`, and sync `applications/shortlist.md` references while preserving other user-authored wording.
4. Validate JSON/R18/R13, confirm remaining `resume_path` values exist, and report the backup location and deleted paths.

Cleanup is never automatic and is not a tracker UI action — do not add a delete button or endpoint without an explicit request (T5).

## 8. Toolchain and commands

| Need | Command / path |
|---|---|
| Resume template (canonical) | `resumes/template/base.docx` — copy and fill in place; never generate from `.typ` or from scratch (R9) |
| Build resume DOCX | Python 3 + `lxml` / `zipfile`, preserving styles, runs and section properties |
| Resume validation | XML parse + template `sectPr`/fonts/colors/sizes/spacing/bullet checks per R9 (paragraph count varies with bullets — not a gate); `pdfinfo <out>.pdf \| grep Pages` → `1`, full-page fill check, and `pdftotext` parity for converted PDFs |
| DOCX → PDF (submission copies) | `cd applications/tracker && bun run convert:pdf -- ../resumes/<name>.docx [output.pdf] [--force]` — canonical DOCX via `docx-preview` + Chromium; never from `.typ` |
| Validate JSON | `node -e "JSON.parse(require('fs').readFileSync('opencode.json','utf8'))"` |
| Validate tracker | `node -e "JSON.parse(require('fs').readFileSync('applications/applications.json','utf8'))"` plus the R13/R18 checks (status/entry vocabulary, lead evidence fields + both drafts, `shared_lead_ids` resolution, `resume_path` existence) |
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
- `applications/leads.json` was merged into `applications/applications.json` on 2026-12-11 (R18) and removed — do not recreate a separate leads file; all leads, drafts and demo ideas live nested under their role entry.
- Outreach drafts in the tracker are unsent proposals; `demo_project_ideas` are proposals only. The agent must not build demo projects (no scaffolding/code/repo/`repo_url`) unless the user explicitly authorizes that specific build — the user builds them later on their own (R18).
- Cleanup of dead applications (R19) is an explicit-request agent workflow, never automatic and never a tracker UI feature. Hard-deletion requires named approval, an outside-repo backup and a shared-file check.
