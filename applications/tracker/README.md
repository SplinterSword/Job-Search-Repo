# Application tracker

A small local Vite + React board for `applications/applications.json`.

```bash
cd applications/tracker
bun install
bun run dev      # http://localhost:5173
bun run build    # tsc --noEmit && vite build
bun run preview  # serves the built app, still with the JSON API
```

Five columns: **Not submitted, Applied, Interviewing, Rejected, Accepted**. Drag a card to change status, or open a card and use the **Move to** buttons in the detail modal (same write path); click a card to see summaries, current status and dates, leads with both message drafts, and demo-project ideas. Use **View resume** / **View cover letter** to open documents in a viewer — raw file paths are not shown. DOCX resumes render with `docx-preview`; PDF resumes open in an iframe; cover letters show as text.

- Statuses are mapped submission-centrically: every never-submitted state (including `skipped_by_instruction`, `dropped`, `expired`) appears under **Not submitted**; `applied`, `applied_accidental` and `message_sent` appear under **Applied**. The original JSON status stays visible on each card.
- Dropping a card writes straight to `../applications.json`: it validates the target against `meta.status_values`, keeps one rotating backup at `../applications.json.bak` (git-ignored), updates `status`/`applied_at`/approval fields and `meta.last_updated`, and writes atomically. Marking **Applied** first requires a confirmation dialog and sets `applied_at` if missing.
- **View resume** opens a sibling `.pdf` when one exists; otherwise it renders the DOCX. The embedded DOCX→PDF converter refreshes that copy: `bun run convert:pdf -- ../resumes/<name>.docx [output.pdf] [--force]`. It writes a one-page US Letter PDF and validates text parity; it never modifies the canonical DOCX.
- Demo-project ideas are proposals only. Nothing here builds a demo (R18).

**Privacy:** the JSON includes phone numbers, email addresses and form answers. This app is for local use only — do not deploy it publicly.
