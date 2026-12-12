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
| Application status, submission, approval or next action | `applications/applications.json` — `status`, `applied_at`, approval fields (see R18) |
| New lead, outreach draft or demo-project idea | `applications/applications.json` — `leads[]` / `demo_project_ideas[]` nested under the relevant role entry (see R18) |
| Resume used or planned for an application | `applications/applications.json` — `resume_path`; the file itself under `applications/resumes/` per R9 |
| Cleanup/removal of a dead application | `applications/applications.json` (remove entry, fix `shared_lead_ids`, update `meta.last_updated`), its `resume_path`/`cover_letter_path` files under `applications/`, and `applications/shortlist.md` references (see R19) |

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
- `applications/applications.json` if the change affects any application, lead, outreach draft, demo-project idea or resume path (R18)

## R9 — Resume generation rules

`resumes/template/base.docx` is the only resume template of record. All resume generation is DOCX-based; the former Typst workflow and its sources have been removed. The ATS and one-page requirements below remain in force.

- Start from a copy of `resumes/template/base.docx` and fill its placeholder paragraphs in place with Python `zipfile` + `lxml`. Never generate a resume from scratch or from a `.typ` file, and never add new styles.
- Preserve the template exactly — fonts, structure and typography alike. Start from a copy of `base.docx` and preserve verbatim from the template: `sectPr` (US Letter 12240×15840 twips, 648-twip/0.45in margins on all sides); Calibri run fonts; `#1B3A6B` for the name and section headings; `#555555` for the contact line and dates; `#1A1A1A` for body text and bold skill labels; 20pt name, 9pt contact, 9.5pt headings and body; bold skill labels and company lines; `ListParagraph` bullet numbering; the template's paragraph spacing/line spacing (`styles.xml`/`numbering.xml`); and the template's section order. Never add styles, substitute fonts or sizes, or rebuild the document.
- **Bullet count is variable — fill the page, don't follow a slot quota.** The template's bullet slots are a starting layout, not a fixed number. Clone or remove bullet paragraphs — copying the exact `ListParagraph` + `numPr` formatting of a template bullet — so the generated resume **just fits one page**: content reaches near the bottom margin (no more than ~0.5in of whitespace) without overflowing. Use 3 skill lines, `EXPERIENCE` with 2 companies, `PROJECTS` with 3 projects and `EDUCATION` as the structure, but vary the bullets per company/project as the evidence and the page require; order strongest bullets first and cut the lowest-value bullets first if it overflows. Never shrink fonts, margins or spacing to fit more text, and never pad with unsupported claims to fill space — if verified evidence runs out, a shorter page is acceptable.
- ATS-friendly: no tables, columns, text boxes, images of text, unusual fonts, or icons in place of text. Keep the template's four standard headings — `TECHNICAL SKILLS`, `EXPERIENCE`, `PROJECTS`, `EDUCATION` — and do not add extra sections.
- Contact information as plain text on one or two lines. Tailor keywords to the job description, but only using skills/achievements actually supported by this repo.
- DOCX is the source of truth. Output PDF and plain text from it when asked. Keep generated application files in a clearly named folder, never in `.secrets/`.
- For forms that reject DOCX, generate the PDF **from the canonical DOCX** with `cd applications/tracker && bun run convert:pdf -- ../resumes/<name>.docx [output.pdf] [--force]`. Never generate final resume PDFs from `.typ` files — the Typst sources have been removed; regenerate PDFs from the DOCX. The converter overwrites a sibling PDF only with `--force`; validate `Pages: 1` and text parity before submitting.
- Validate each resume: XML parses; `word/document.xml` preserves the template's `sectPr`, run fonts/colors/sizes, paragraph spacing and bullet numbering; there are no tables, columns, text boxes or drawings. Paragraph count may differ from the template's 36 — that is expected when bullets are cloned or removed — so the paragraph count is **not** the gate. The gate is the preserved formatting plus a rendered check: convert with `convert:pdf`, confirm `Pages: 1` via `pdfinfo`, and confirm the page is actually full to the bottom margin (not half-empty, not overflowing).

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
- Resume: validate the `base.docx`-derived file per R9 (XML parse, preserved `sectPr`/fonts/colors/sizes/spacing/bullets, no tables/columns/text boxes; paragraph count varies with bullets — render with `convert:pdf`, confirm `Pages: 1` and full-page fill)
- Application tracker: `applications/applications.json` parses; every `status`/`entry_type`/`outreach_status` is in the `meta` vocabulary; every lead has `source_url`, `verified_at`, `confidence`, `relevance` and both outreach drafts; every `shared_lead_ids` entry resolves to a stored lead; every `resume_path` exists; no stale references to the removed separate leads file remain in `applications/` data files (R18); after cleanup, no remaining entry points to a deleted resume/cover-letter file (R19)
- Links: no stale old filenames or placeholder URLs remain
- Git: `git status --short` shows only intended files

Do not declare success if a validation fails.

## R14 — Git and commit hygiene

- Stage only files belonging to the current request; use `git add <explicit paths>`.
- Never use `git add -A` when unrelated user work exists.
- Commit messages: short, imperative, descriptive (`content: add medicoed log, responsibilities and achievements`, `fix: correct resume template spacing`).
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

## R18 — Canonical application & lead tracker

`applications/applications.json` is the **single source of truth** for every application, researched company, lead (HR manager, recruiter, hiring manager, engineering lead, founder), outreach draft and demo-project idea. There is no separate `leads.json` — do not recreate it. The full schema lives in `.agent/skills.md` §5; this rule defines the behavior.

- **Role-centric layout.** Top-level `meta` (minimal validation vocabulary only: `last_updated`, `entry_types`, `status_values`, `outreach_status_values`) plus `applications[]`. Each entry is one job role (`entry_type: "role"`) and owns everything for that role: company and role summaries, posting metadata, status, approval fields, `resume_path`, `leads[]`, and `demo_project_ideas[]`. A researched company with no fitting role is an `entry_type: "research_only"` entry (`role_title: null`, `status: "not_applied"`, `research_status` set) so its leads and ideas stay in the same array — never a second top-level array.
- **Store each lead once.** A lead is stored in full on exactly one entry — prefer the submitted/active role for that company. Sibling entries at the same company list that lead's id in `shared_lead_ids` and never duplicate contact data, so contacts cannot drift out of sync.
- **Status lifecycle.** Core flow: `not_applied` → `prepared` → `applied` → `interviewing` → `rejected` | `accepted`. Granular states from the `meta.status_values` vocabulary are also allowed (`shortlisted`, `in_preparation`, `prepared_pending_approval`, `applied_accidental`, `message_sent`, `dropped`, `expired`, `skipped_by_instruction`). `not_applied` is the default for anything not yet submitted. Set `status: "applied"` (and `applied_at`) **only after a confirmed submission**; record `approved_by_user` / `approval_note`, or mark `applied_accidental` truthfully when a submission happened without approval. The local tracker UI at `applications/tracker/` may move statuses through its five columns, but it must require confirmation before `applied` and never fabricate a submission. Status history is not tracked.
- **Leads require evidence.** Every lead needs `name`, `title`, `profile_url` or `source_url`, `verified_at`, `confidence` and `relevance`. Never invent a name, title, email or URL (R5). If an entity or contact cannot be verified, record that honestly (`research_status` such as `entity_unverified`) and do not draft outreach to them.
- **Two outreach drafts per lead, in the user's format.** Each lead carries `outreach_drafts.without_demo_project` and `outreach_drafts.with_demo_project`, grounded only in repo-verified evidence (R2/R3) and tailored to that lead and role. Both follow this structure exactly: greeting (`Hi {FirstName},`); the intro line ("I'm Sparsh Jain, a Full Stack Engineer with 1.5 years of experience."); one paragraph stating what the company needs (from its posting/product research) and my matching shipped evidence; one gap paragraph; then "Thank you for your time." and the sign-off (`Sparsh Jain` + `https://github.com/SplinterSword`). The gap comes from studying the company first (R20) — a concrete feature I would fill, derived only from stored evidence (`demo_project_ideas[]` where present, otherwise the entry's `value_proposition`/`company_summary`). For service/consultancy companies the gap is a client-delivery angle (stack/domain/past comparable work), not a gap in their own product. Without-demo gap: "A feature like {feature} would do wonders for your platform, and I could build a small proof-of-concept for it and walk you through it live if that would be useful." With-demo gap: "I found one feature gap in your products. It lacks {feature}. I think this feature will make your product better. I have built a small demo to show this and I would be happy to walk you through it live if that would be useful." followed by a standalone `[Link]` paragraph. No em dashes in either draft — use commas or full stops instead. Drafts are **not sent messages**: `outreach_status` stays `not_sent` until an actual send, which requires explicit user approval per R10; update the tracker the same day.
- **Demo projects are ideas only — the user builds them.** `demo_project_ideas[]` items are proposals for an evidenced gap in a company's services: each requires `gap`, `evidence_url` and `status: "idea"`. The agent must **not** build, scaffold, or write code for a demo project in this repository, create a repo for it, or fill `repo_url`, unless the user explicitly authorizes that specific build — by default the user builds demo projects later on their own. Never mark an idea `built`/shipped without user confirmation and evidence in the repo. The `with_demo_project` draft is a **ready-to-use template written as if the demo exists**, with a literal `[Link]` placeholder: it may be sent only after the user has actually built the demo, `[Link]` is replaced with the live URL, and `repo_url` is recorded. Until then it is a draft, never a claim — sending it with `[Link]` still present, or claiming a demo before it exists, is fabrication (R5).
- **Resume path.** Every role entry records `resume_path` — the resume planned or used for that application. It must exist on disk and be derived from `resumes/template/base.docx` per R9. Update it in the same change whenever the resume changes.
- **Summaries and user wording.** `company_summary` / `role_summary` come only from verified sources (posting, company page, or the prior tracked record). Preserve user-authored `notes` and `approval_note` wording verbatim; update only stale file cross-references.
- **Validate per R13** after every tracker change.

## R19 — Cleanup of dead applications (on request only)

Cleanup happens **only when the user explicitly asks**; never automatically and never as a side effect of a status change. "Dead" means terminal closed statuses only: `rejected`, `expired`, `dropped`, `skipped_by_instruction`. `applied`, `applied_accidental`, `message_sent`, `interviewing`, `accepted` and every `research_only` entry are never selected by this rule.

1. List the exact candidates (`id`, company, role, status, `resume_path`, `cover_letter_path`) and get explicit approval naming the targets before deleting anything (AGENT.md §2, R15). No approval → no deletion.
2. Back up `applications/applications.json` and every file to be deleted to an ignored location **outside the repo** (e.g. `/tmp/opencode/`) before any removal. Do not create an in-repo archive unless the user asks for one.
3. Remove the approved entries from `applications[]`. Delete their `resume_path` DOCX/PDF and cover-letter/reference files **only if no remaining entry references them** — check `resume_path`, `cover_letter_path`, `form_answers.resume_attached` and `shared_lead_ids`. Never delete a shared file.
4. Update `meta.last_updated`, fix dangling `shared_lead_ids` in sibling entries, and update `applications/shortlist.md` where it references removed applications — preserve all other user-authored wording.
5. Validate per R13/R18: JSON parses, all remaining `resume_path` values exist, no orphan file references, and `git status --short` shows only intended deletions. Report the backup location and deleted paths.

Never delete active applications, demo-project work or unrelated files; never skip the approval, backup or shared-file check. Do not add a delete action to the tracker UI without an explicit request.

## R20 — Research the company first, draft second

Before drafting any application material or outreach message for a company, study the company itself. Never draft from a generic template and fill in a name.

1. **Official sources first.** Read the company's **main website** (home, about, products/services, clients/case studies, careers) and the live job posting before writing anything. Use Firecrawl scrape/search (R11). Record the URLs actually used in the entry (`company_website`, `verification.source_url`, `notes`). If the entity cannot be verified from official sources, record that honestly and do not draft outreach (R18).
2. **Extract specifics.** Note what the company sells or builds, who its customers are, the stack/tools named on the site and in the posting, and the concrete problem behind the opening.
3. **Find how I am useful — from repo evidence only, in this priority order:** (a) same-field experience already shipped (experience logs/`achievements.md` — name the company, product and metric); (b) an existing project that can be shown (repo/live demo/video in `projects/`); (c) only then a proposed proof-of-concept I *would* build (user-built later, R18) — never presented as built or live.
4. **Match the angle to the company type.** Product company: a specific product/feature gap tied to their users or roadmap (the demo angle). Service/consultancy company: client-delivery value — the stack and domain I have delivered for clients, comparable past work, and a POC framed as a sample client scenario, **not** a gap in their own product. It is expected that there may be nothing to demo for a service company; the proof is past delivery. If no specific, honest angle exists, say so and record it — never manufacture one.
5. **Specificity gate (hard fail).** Before storing any draft or tailored application material, check it names at least one company-specific detail (product, service, client, posting stack or problem) **and** at least one named piece of my evidence (experience or project, with its metric where one exists). Generic filler any candidate could send ("passionate about", "excited to apply", unnamed "relevant experience") fails the gate: research more, or do not draft.
