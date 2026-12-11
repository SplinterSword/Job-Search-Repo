# Application tracker

A small local Vite + React board for `applications/applications.json`.

```bash
cd applications/tracker
bun install
bun run dev      # http://localhost:5173
bun run build    # tsc --noEmit && vite build
bun run preview  # serves the built app, still with the JSON API
```

Five columns: **Not submitted, Applied, Interviewing, Rejected, Accepted**. Drag a card to change status; click a card to see summaries, current status and dates, documents, leads with both message drafts, and demo-project ideas.

- Statuses are mapped submission-centrically: every never-submitted state (including `skipped_by_instruction`, `dropped`, `expired`) appears under **Not submitted**; `applied`, `applied_accidental` and `message_sent` appear under **Applied**. The original JSON status stays visible on each card.
- Dropping a card writes straight to `../applications.json`: it validates the target against `meta.status_values`, keeps one rotating backup at `../applications.json.bak` (git-ignored), updates `status`/`applied_at`/approval fields and `meta.last_updated`, and writes atomically. Marking **Applied** first requires a confirmation dialog and sets `applied_at` if missing.
- Demo-project ideas are proposals only. Nothing here builds a demo (R18).

**Privacy:** the JSON includes phone numbers, email addresses and form answers. This app is for local use only — do not deploy it publicly.
