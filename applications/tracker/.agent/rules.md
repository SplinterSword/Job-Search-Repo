# rules.md — Application Tracker Operating Rules

These rules bind every task inside `applications/tracker/`. When they conflict with root `.agent/rules.md`, these tracker rules win for tracker work; root rules still govern facts, external actions and the canonical data (especially R5, R10, R13 and R18).

## T1 — Single source of truth

`applications/applications.json` is the canonical record (root R18). The tracker never keeps a second JSON copy, a static import of the data, or hard-coded application records in components. It reads through `GET /api/applications` and renders that response. No `leads.json` — do not recreate one.

## T2 — Five-column mapping

The board has exactly five columns: **Not submitted, Applied, Interviewing, Rejected, Accepted**. Mapping is submission-centric:

| Column | JSON statuses |
|---|---|
| Not submitted | `not_applied`, `shortlisted`, `prepared`, `in_preparation`, `prepared_pending_approval`, `skipped_by_instruction`, `dropped`, `expired` |
| Applied | `applied`, `applied_accidental`, `message_sent` |
| Interviewing | `interviewing` |
| Rejected | `rejected` |
| Accepted | `accepted` |

The original JSON status stays visible on each card, so "skipped by instruction" is never presented as a company rejection. Do not add columns without an explicit request.

## T3 — Status writes

- Status changes go through `PATCH /api/status` only. The handler validates the target against `meta.status_values`, re-reads the JSON fresh, updates `status`, `applied_at`/approval fields and `meta.last_updated`, writes to a temp file and renames it atomically, and keeps one rotating `applications.json.bak` (git-ignored). Status history is not tracked.
- Moving to `applied` requires the UI confirmation dialog and sets `applied_at` if missing. The UI must never create `applied_accidental`; that state is only for truthful historical records.
- Preserve user-authored `notes` and `approval_note` verbatim.
- A test drag that writes real data must be reported and restored from the backup unless the user intended the change.

## T4 — No fabrication or external action

- Never invent a status, lead, outreach draft, demo idea, date, metric or URL. All displayed content comes from the JSON.
- Demo-project ideas are proposals only (`status: "idea"`, `repo_url: null`). The agent does not build a demo from this app (root R18).
- Outreach drafts are unsent drafts in the user's format (root R18/R20): they must be company-specific (researched from the company's main website and posting first) and name how I am useful — shipped same-field experience, an existing project, or a proposed POC. Service companies get a client-delivery angle, not a forced product gap. Without-demo offers to build a proof-of-concept; with-demo is written as if built and keeps a literal `[Link]` placeholder until a real demo URL exists. The app has no send, message, submit or email action, and none may be added without explicit approval (root R10). Never present a `[Link]` draft as sendable.

## T5 — YAGNI and minimal dependencies

Do not add a dependency, route, page, column, animation library, UI kit or visual redesign without an explicit request. Approved dependencies are exactly those in `package.json` — `docx-preview` for rendering/converting DOCX and `playwright-core` for the PDF converter are explicitly approved; native HTML5 drag-and-drop and plain CSS are the established approach.

## T6 — Bun only

Use `bun install`, `bun run dev`, `bun run build`, `bun run preview` and `bun.lock`. Do not introduce npm, yarn, pnpm or a `package-lock.json`.

## T7 — Privacy and local-only

- The JSON contains phone numbers, email addresses and form answers. Never deploy or publish the app, and never print those values in tool output, reports or screenshots.
- Keep `node_modules/`, `dist/`, `applications.json.bak` and `*.tmp` ignored; never stage them.
- Stop the local dev server after verification.

## T8 — Build, data and browser gates

After every change:

- `bun run build` must pass with zero TypeScript errors.
- `applications/applications.json` must parse and pass root R13/R18 checks (vocabulary, lead evidence fields, resolved `shared_lead_ids`, existing `resume_path`).
- For visual or interaction changes, load the local board in Playwright and check the five columns, the detail modal and (if relevant) a status write that is then restored.
- Do not declare success if a gate fails.

## T9 — Scope discipline

Touch only files inside `applications/tracker/` unless explicitly asked. Root pointers may be updated when the tracker's purpose or interface changes materially. Never change root career data, resume files or `SplinterSword/` from a tracker task.

## T10 — Keep the three tracker agent docs current

Whenever a change affects the tracker's structure, components, dependencies, styling, API or workflows, update all three files that need it **in the same change**:

- `applications/tracker/.agent/AGENT.md` — authority, toolchain, responsibilities, tone, checklist
- `applications/tracker/.agent/rules.md` — operating rules
- `applications/tracker/.agent/skills.md` — file map, data flow, API contract, commands, caveats

Do not leave a doc describing an older column set, endpoint, dependency or layout. Documentation drift is an incomplete task.

## T11 — Commit hygiene

Stage only tracker files belonging to the task by explicit path. Keep commit messages short and descriptive. Never stage `node_modules/`, `dist/`, `.bak`, `.tmp`, root secrets or browser artifacts.

## T12 — When to ask

Ask when a change would add structure, dependencies or unverified content; when the root data conflicts with the UI; before any deploy or external action; or before changing the status vocabulary/root R18. Ask one focused question with concrete options.

## T13 — Cleanup of dead applications (on request only)

Cleanup follows root R19 and happens **only when the user explicitly asks** — never automatically, never from the board UI, and never as a side effect of a status move. Dead means `rejected`, `expired`, `dropped`, `skipped_by_instruction` only. Active states and `research_only` entries are never selected.

- List exact candidates (`id`, company, role, status, `resume_path`, `cover_letter_path`) and get explicit approval naming them. No approval → no deletion.
- Back up `applications/applications.json` and every file to delete outside the repo before removal; hard-delete approved entries and their resume/cover-letter/reference files only if no remaining entry references those files.
- Update `meta.last_updated`, repair dangling `shared_lead_ids`, sync `applications/shortlist.md`, and validate JSON/R13/R18 plus remaining file paths. Report backup location and deleted paths.
- Do **not** add a delete button, menu item or API endpoint to the tracker for cleanup without an explicit request (T5). The UI stays status-only.
