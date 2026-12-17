# skills.md — Application Tracker Reference

Complete reference for the `applications/tracker/` subproject. Root career data and cross-project rules live in `/home/splintersword/Projects/Personal/Job-Search-Repo/.agent/`; the canonical data file is `applications/applications.json` (root R18).

## 1. Purpose

This folder is a local Vite + React + TypeScript board for viewing and moving job-application records. It has five drag-and-drop columns and a click-through detail view. It is **not** deployed anywhere — the data includes personal form answers.

Approved dependencies are exactly those in `package.json`: `react`, `react-dom`, `docx-preview` (explicitly approved for DOCX rendering), and dev dependencies `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`, `playwright-core` (approved for the DOCX→PDF converter), `typescript`, `vite`. No others without an explicit request. Context7 has no `docx-preview` entry; its `renderAsync(data, bodyContainer, styleContainer?, options?)` API was verified from the package README.

## 2. File map

```
applications/tracker/
├── .agent/
│   ├── AGENT.md      # tracker agent identity and authority
│   ├── rules.md      # tracker-specific rules (T1-T13)
│   └── skills.md     # this reference
├── README.md         # how to run/build; status mapping and privacy note
├── bun.lock          # keep committed
├── index.html        # HTML shell; mounts /src/main.tsx
├── package.json      # Bun scripts and dependencies
├── tsconfig.json     # strict TS, bundler resolution, noEmit
├── vite.config.ts    # React plugin + local JSON/API plugin
├── scripts/
│   └── docx-to-pdf.mjs  # canonical DOCX → one-page PDF converter (submission copies)
└── src/
    ├── main.tsx      # React StrictMode root
    ├── App.tsx       # board, drag and drop, detail modal, attachment viewer, API calls
    ├── status.ts     # columns, status mapping, card counts, formatting
    ├── types.ts      # TrackerData and entry/lead/idea types
    └── styles.css    # plain CSS board, cards and modal
```

## 3. Commands

| Task | Command |
|---|---|
| Install | `bun install` |
| Dev server | `bun run dev` (http://localhost:5173) |
| Build/typecheck | `bun run build` (`tsc --noEmit && vite build`) |
| Preview build (API still active) | `bun run preview` |
| Visual check | Playwright against the local URL; stop the server afterwards |
| DOCX → PDF | `bun run convert:pdf -- ../resumes/<name>.docx [output.pdf] [--force]` — sibling PDF by default; refuses to overwrite without `--force` |

## 4. Data flow and API contract

The frontend never imports the JSON. On mount, `App.tsx` calls `GET /api/applications` and stores the full `TrackerData` response in state. The Vite plugin in `vite.config.ts` handles all three endpoints in dev and preview (`configureServer` / `configurePreviewServer`). Raw file paths are never rendered in the UI.

| Endpoint | Request | Response |
|---|---|---|
| `GET /api/applications` | — | `200` → full `applications/applications.json` (`TrackerData`) |
| `PATCH /api/status` | `{ id: string, status: string, confirmed?: boolean }` | `200` → `{ entry: ApplicationEntry, changed: boolean }`; `400` → `{ error: string }` |
| `GET /api/file` | `?id=<entry-id>&kind=resume\|cover` | Resume: `200` → DOCX/PDF bytes with the right `Content-Type`; cover letter: `200` → `{ text }`; `404` if the entry or file is missing/out of scope |

`/api/file` resolves the path from the entry's `resume_path` / `cover_letter_path`, requires it to stay under `applications/resumes/` or `applications/cover-letters/` respectively (path-traversal guard), and streams only that file. For a resume whose `resume_path` is a `.docx`, a sibling `.pdf` is preferred when present (served as `application/pdf`); the client inspects `Content-Type` rather than the path extension. Cover letters are returned as text.

Write behavior (T3):

1. Validate `status` against the hard-coded `ALLOWED_STATUSES` set, which mirrors `meta.status_values` (including `interviewing`, `rejected`, `accepted`).
2. Find the entry by `id`; if `status` is unchanged, return `changed: false` without writing.
3. If the target is `applied`, require `confirmed === true` (the UI shows a confirmation dialog first).
4. Copy the JSON to `applications.json.bak`, set `status`, set `applied_at` if missing, update approval fields and `meta.last_updated`, write to `applications.json.tmp` and rename atomically. No history array is written.
5. The UI replaces just that entry in state from the response.

## 5. Status mapping

Defined in `src/status.ts` (`COLUMNS`, `columnForStatus`, `targetStatusFor`):

| Column key | Label | Target JSON status | Incoming statuses |
|---|---|---|---|
| `not_submitted` | Not submitted | `not_applied` | `not_applied`, `shortlisted`, `prepared`, `in_preparation`, `prepared_pending_approval`, `skipped_by_instruction`, `dropped`, `expired` |
| `applied` | Applied | `applied` | `applied`, `applied_accidental`, `message_sent` |
| `interviewing` | Interviewing | `interviewing` | `interviewing` |
| `rejected` | Rejected | `rejected` | `rejected` |
| `accepted` | Accepted | `accepted` | `accepted` |

Dropping into `not_submitted` sets `not_applied`; granular never-submitted states are preserved until the user explicitly moves them. The original status remains visible as a card badge.

## 6. UI structure

- `App.tsx` — fetches data, renders the five columns and counts, handles native HTML5 drag/drop (`dataTransfer` carries the entry id), opens the detail modal on card click, shows banners for errors/notices, and calls `PATCH /api/status`. Columns stretch to the height of the tallest column (and at least the viewport) so every column stays droppable while scrolling; only the column under the pointer is highlighted during a drag.
- `Detail` modal — sections: Summary; Status (with **Move to** buttons for the five columns, using the same `move()`/`PATCH` path and Applied confirmation as drag); Documents & form answers; Open roles recorded; Leads & messages (both drafts with copy buttons); Potential demo projects (proposals only, not built); Verification. The Documents section shows **View resume** / **View cover letter** buttons instead of raw paths, and suppresses path-like form-answer fields. `Escape` and backdrop click close it.
- `AttachmentViewer` — nested modal above the detail modal. Resume bytes are fetched from `/api/file`; if the response is a PDF it is shown in an iframe via an object URL, otherwise it is rendered with `docx-preview` `renderAsync`. Cover letters render as preformatted text. Header shows company/role/type, not a path; `Escape`/backdrop close it.
- `scripts/docx-to-pdf.mjs` — Node/Bun CLI using `docx-preview` in Chromium + `page.pdf()`. Generates a sibling PDF from a canonical DOCX (US Letter, 0.45in margins), validates `Pages: 1` and text parity with `pdftotext`, and never modifies the DOCX. Requires `--force` to replace an existing PDF.
- `status.ts` — column definitions, status-to-column mapping, card counts and `formatValue`.
- `types.ts` — `TrackerData`, `ApplicationEntry`, `Lead`, `DemoIdea`, `OpenRole`. If the JSON schema changes, update these types and the components that render them together.
- `styles.css` — plain CSS; five-column horizontal board, navy accents, cards, modal. No Tailwind.

## 7. Validation workflow

1. `bun run build` (TypeScript + Vite).
2. `node -e "JSON.parse(require('fs').readFileSync('applications/applications.json','utf8'))"` and the root R13/R18 checks.
3. Local Playwright check: five columns, 30 cards, detail modal opens with leads/drafts/demo ideas; a test drag writes the JSON and appends history, then restore from `applications.json.bak`.
4. `git status --short` shows only intended files; no personal data or secrets in output.

Cleanup is not a UI feature: dead-application removals follow root R19/T13 and are performed by the agent with explicit approval and an outside-repo backup. Do not add a delete button or endpoint without an explicit request (T5).

## 8. Known caveats

- Playwright MCP in this environment expects a Chromium build newer than the one installed (`chromium-1255`). Either run `npx @playwright/mcp install-browser chromium`, or use a local `playwright-core` script with `executablePath` pointing at `/home/splintersword/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`.
- Keep the dev server running only while verifying; stop it afterwards.
- `applications.json.bak` and `*.tmp` are git-ignored by the root `.gitignore` — never commit them.
- No npm: use Bun for everything.
- These three `.agent` docs are **not** in `opencode.json`'s global `instructions` array (that would load them into every session). Root `.agent/AGENT.md` §10 and root `.agent/skills.md` §4 point here — read them when working in this subproject.
- Demo-project ideas are proposals only; the agent does not build them (root R18). Outreach drafts are never sent (root R10); the with-demo draft keeps a literal `[Link]` placeholder until a real demo live URL replaces it. Drafts follow root R20: study the company's main website/posting first, name a company-specific detail plus named evidence of mine, and use a client-delivery angle for service companies — never generic filler.
- Cleanup of dead applications (root R19, T13) is never automatic and is not exposed in the board UI; any deletion needs named approval, an outside-repo backup and a shared-file check.
- `docx-preview` is rendered inside a dedicated container with its `className` prefix (`docx-view`) so its injected styles do not leak into the board. It cannot display every Word feature perfectly; use the PDF variant when one exists.
- No LibreOffice/pandoc is installed here — DOCX-to-PDF conversion uses Chromium + `docx-preview`, not an Office renderer. The sibling PDF the viewer prefers is generated by `convert:pdf`; if a DOCX is regenerated, rerun the converter to refresh its PDF copy, otherwise the viewer shows the older PDF.
