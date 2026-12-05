# rules.md — Operating Rules

These rules are binding for every task in this repository. If two rules conflict, the earlier rule wins, except where a rule explicitly says otherwise.

## R1 — Propagate every new fact to every relevant file

A fact is not "recorded" until all dependent files agree with it. When information is added or changed, identify and update **all** of the following that apply:

| Changed information | Must also update |
|---|---|
| Name, contact, headline, years of experience | `profile/identity.yaml`, `profile/summary.md`, resume templates, any generated resume |
| A skill or technology | `profile/skills.yaml`, relevant `experience.yaml` / `project.yaml` technology lists, `experiences/index.yaml`, `projects/index.yaml`, tailored resumes |
| Education | `profile/education.yaml`, resume templates, generated resumes |
| New/changed experience | `experiences/<id>/`, `experiences/index.yaml`, `profile/summary.md` if it changes the narrative, generated resumes |
| New/changed project | `projects/<id>/`, `projects/index.yaml`, `profile/skills.yaml` if new tech, generated resumes |
| New achievement/certification/open-source item | Its collection `index.yaml`, related `profile/summary.md` or skills if relevant, generated resumes |
| A metric or result in a raw log | `responsibilities.md`, `achievements.md`, index metadata, summary, generated resume bullets |
| Any fact shown on the public site | `portfolio/src/data/portfolio.ts` (see `portfolio/.agent/rules.md` P1/P2) |
| Contact links, headline, years of experience, current role/companies | `SplinterSword/README.md` (see R17) |

Never leave a stale copy behind. Use `grep` across the repo to find duplicates before finishing.

## R2 — Source of truth

Prefer evidence in this order:

1. Raw source: `experiences/*/log.md`, upstream project READMEs/technical docs, Coursera share pages, GitHub PR pages.
2. The Master resume: `base-resumes/docs/Sparsh_Jain_Master_Resume.docx`.
3. Structured metadata: `*.yaml` files.
4. Curated summaries: `README.md`, `achievements.md`, `highlights.md`, `profile/summary.md`.

If sources disagree, surface the conflict and ask rather than silently picking one.

## R3 — Always use the most impressive points

When writing from a log or project documentation, select the strongest concrete material:

- Prefer metrics: counts, percentages, durations, team size, concurrency, accuracy, latency, cost.
- Prefer ownership signals: "from scratch", "solo", "led", "architected", "owned", "migrated", "deployed".
- Prefer difficult engineering tradeoffs: replacing web scraping with official datasets/APIs, semantic scoring over keyword heuristics, SFU over P2P mesh, zero-knowledge crypto, multi-tenant isolation.
- Prefer outcomes that demos, clients, investors, or users responded to.
- Skip routine maintenance, typo fixes, and vague "worked on X" statements.

For projects, also use the upstream README's problem framing and architecture, not just the resume one-liner.

## R4 — XYZ achievement format

Every achievement bullet must read as:

> **Did X** by **Y**, resulting in **Z**.

Rules:
- X = strong action verb + what was accomplished.
- Y = the method, technology, or decision that made it possible.
- Z = the concrete result or metric.
- One idea per bullet. No "responsible for", no "helped with", no invented numbers.
- Applies to `experiences/*/achievements.md`, `achievements/*/highlights.md`, `certificates/*/achievements.md`, `opensource/*/achievements.md`.

## R5 — No fabrication

Never invent or infer:
- Names, dates, titles, companies, schools, degrees, GPAs.
- Metrics, percentages, user counts, team sizes, performance numbers.
- URLs, PR numbers, repositories, certificates, or credentials.

If the repository and verified sources do not contain a fact, omit it or ask the user.

## R6 — Keep indexes and entries consistent

- Every collection has an `index.yaml` with a top-level key matching its folder name (`experiences`, `projects`, `achievements`, `certificates`, `opensource`).
- Every index entry's `id` must equal the entry metadata's `id`.
- Every `path` must resolve to an existing directory.
- Categories and technologies in the index must match the entry metadata if the entry has them.
- When adding an entry, update the index in the **same change**.

## R7 — Naming and structure conventions

- Folder names: lowercase, hyphens for spaces (`noise-margin-detector/`). Two legacy folders contain spaces (`cognitive sprints/`) — preserve them until explicitly asked to rename.
- Metadata filenames per collection: `experience.yaml`, `project.yaml`, `achievement.yaml`, `certificate.yaml`, `contribution.yaml`.
- Markdown files: `README.md` (curated write-up), `responsibilities.md`, `achievements.md`, `highlights.md`, `log.md`, `Technical_Documentation.md`.
- YAML keys: `snake_case`. Quote strings containing `: ` or starting with special characters.
- Dates: ISO-like `YYYY-MM` or `YYYY-MM-DD`; string-quote full dates in YAML.
- Maintain the existing section order: profile → experiences → projects → achievements → certificates → opensource → resumes.

## R8 — Update documentation with every change

"Documentation" means any file that describes the fact, not just the obvious one. After any content change, re-check:

- The relevant `index.yaml`
- The entry metadata and its Markdown companions
- `profile/summary.md` and `profile/skills.yaml` if the change affects the person's story or stack
- `README.md` at repo root only if the repository's purpose/workflow changes
- `.agent/skills.md` if the repository structure, schema, or workflow changes
- Resume templates/generated resumes if the change affects application content

## R9 — Resume generation rules

`resumes/template/base.docx` is the only resume template of record. This rule supersedes the Typst-generation workflow and the Typst `pdfinfo` gate in R13 for resume deliverables; the ATS and one-page requirements below remain in force.

- Start from a copy of `resumes/template/base.docx` and fill its placeholder paragraphs in place with Python `zipfile` + `lxml`. Never generate a resume from `resumes/template/base.typ` or from scratch, and never add new styles.
- Preserve the template exactly: Calibri run fonts; `#1B3A6B` for the name and section headings; `#555555` for the contact line and dates; `#1A1A1A` for body text and bold skill labels; 20pt name, 9pt contact, 9.5pt headings and body; US Letter with 0.45in margins; bold skill labels and company lines; `ListParagraph` bullet numbering; and the template's section order.
- Use every template slot for which the repo has verified evidence: 3 skill lines, `EXPERIENCE` with 2 companies × up to 7 bullets, `PROJECTS` with 3 projects × 2 bullets, and `EDUCATION`. Do not pad with unsupported claims; omit a slot rather than invent a fact.
- One page and fully used: content should leave no more than ~0.5in of whitespace before the bottom margin, must never overflow, and must not shrink fonts or margins to fit more text. If a resume overflows, cut the lowest-value bullets, not headings or contact info.
- ATS-friendly: no tables, columns, text boxes, images of text, unusual fonts, or icons in place of text. Keep the template's four standard headings — `TECHNICAL SKILLS`, `EXPERIENCE`, `PROJECTS`, `EDUCATION` — and do not add extra sections.
- Contact information as plain text on one or two lines. Tailor keywords to the job description, but only using skills/achievements actually supported by this repo.
- DOCX is the source of truth. Output PDF and plain text from it when asked. Keep generated application files in a clearly named folder, never in `.secrets/`.
- Validate each resume: XML parses; `word/document.xml` preserves the template's `sectPr`, run fonts/colors/sizes and bullet numbering; there are no tables, columns, text boxes or drawings; and the paragraph count stays within the template's 36-slot budget. If a DOCX-to-PDF renderer is available, confirm `Pages: 1`; otherwise the preserved template section properties and slot budget are the one-page gate.

## R10 — External actions require approval

- Before submitting an application, clicking a final "Submit", sending a connection request/message, or posting anything: stop and ask for explicit approval naming the specific action and target.
- Filling forms and uploading documents is allowed as preparation; the final submission is not.
- Never store user credentials in the repo. If a site needs login, ask the user to log in in the Playwright browser session.
- Use Playwright's accessibility snapshots, not blind clicking. Verify the page state before and after actions.

## R11 — Web research rules

- Use Firecrawl for search/scrape/crawl; Context7 for library docs; direct HTTP for raw files and public APIs.
- Fetch upstream documentation verbatim into project folders; do not silently rewrite fetched READMEs except to fix known-stale local references or an explicitly provided correction.
- Record source URLs in `verification.sources` or `links`.
- Respect site terms and rate limits; do not bypass authentication or CAPTCHAs.
- If a source is unreachable, report it instead of substituting invented content.

## R12 — Security and secrets

- The Firecrawl key lives only at `.secrets/FIRECRAWL_API_KEY` and is referenced in config as `{file:.secrets/FIRECRAWL_API_KEY}`.
- Never print, echo, quote, or paste the token into a file, tool output, commit message, or final answer.
- `.secrets/` and `.playwright-mcp/` must remain in `.gitignore`.
- Before committing, review `git diff --cached` to confirm no secret or browser artifact is included.

## R13 — Validation gates

After any change, run the checks that apply:

- JSON: `node -e "JSON.parse(require('fs').readFileSync('opencode.json','utf8'))"`
- YAML: Python `yaml.safe_load` on every edited `.yaml`
- Paths: every `path` / `*_file` / `documentation` entry resolves
- Resume: validate the `base.docx`-derived file per R9 (XML parse, preserved `sectPr`/fonts/colors/bullets, ≤36 paragraphs, no tables/columns/text boxes); if a DOCX renderer is available, confirm `Pages: 1`
- Links: no stale old filenames or placeholder URLs remain
- Git: `git status --short` shows only intended files

Do not declare success if a validation fails.

## R14 — Git and commit hygiene

- Stage only files belonging to the current request; use `git add <explicit paths>`.
- Never use `git add -A` when unrelated user work exists.
- Commit messages: short, imperative, descriptive (`content: add medicoed log, responsibilities and achievements`, `fix: correct typst template spacing`).
- Do not force-push, rewrite history, or change branches/worktrees without explicit instruction.
- If the user asks for separate commits, split by logical unit and verify each commit's file list.

## R15 — When to ask

Ask the user when:
- Two sources disagree and neither is clearly authoritative.
- A requested change would contradict an existing fact.
- An external action is about to happen.
- The scope of "update all relevant files" is genuinely ambiguous.
- A credential, payment, or account is involved.

Ask one focused question with concrete options. Do not ask a long list of hypotheticals.

## R16 — New information and the portfolio website

When new information is added anywhere in the career record:

1. Read `portfolio/.agent/AGENT.md`, `portfolio/.agent/rules.md` and `portfolio/.agent/skills.md` before touching the website.
2. Update `portfolio/src/data/portfolio.ts` only for facts that genuinely belong on the public site.
3. Follow YAGNI: do **not** add new pages, routes, sections, dependencies, libraries, images or navigation items "just in case". Only the smallest change that keeps the site accurate.
4. Copy experience achievement bullets verbatim from root `experiences/*/achievements.md`; never rewrite them for the site.
5. Verify with `bun run build` and, if visually relevant, a local Playwright check.

Root career files stay the source of truth; the portfolio is a presentation of them, not an independent record.

## R17 — GitHub profile README sync

`SplinterSword/README.md` is the GitHub profile surface and lives in a nested git repo. When new information is added to the career record, check whether it needs an update — especially contact links, headline, years of experience, current companies/products, or the tech stack.

- Keep it short, first-person and human, in the voice of `profile/summary.md` — no brochure lists or hype.
- Update only the lines affected by the new fact; do not restructure it without being asked.
- The four links must always match `profile/identity.yaml`.
- If the README changes, commit inside `SplinterSword/` and then stage the updated gitlink pointer in the parent repo so both repositories record the change.
- If no GitHub-profile fact changed, leave the README alone (YAGNI).
