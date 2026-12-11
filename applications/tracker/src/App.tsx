import { useEffect, useState } from 'react'
import type { ApplicationEntry, Lead, TrackerData } from './types'
import {
  COLUMNS,
  cardCounts,
  columnForStatus,
  formatValue,
  targetStatusFor,
  type ColumnKey,
} from './status'

function Field({ label, value }: { label: string; value: unknown }) {
  const text = formatValue(value)
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <span className="field-value">{text}</span>
    </div>
  )
}

function Link({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (!href) return <span className="muted">—</span>
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function copy(text: string | null) {
  if (text) void navigator.clipboard?.writeText(text)
}

function LeadCard({ lead }: { lead: Lead }) {
  return (
    <div className="subcard">
      <div className="subcard-head">
        <div>
          <strong>{lead.name}</strong>
          <div className="muted small">{lead.title}</div>
        </div>
        <span className="badge small">{lead.outreach_status?.replaceAll('_', ' ')}</span>
      </div>
      <div className="link-row">
        <Link href={lead.profile_url}>Profile</Link>
        <span className="sep">·</span>
        <Link href={lead.source_url}>Source</Link>
      </div>
      <div className="field-grid">
        <Field label="Verified" value={lead.verified_at} />
        <Field label="Confidence" value={lead.confidence} />
        <Field label="Relevance" value={lead.relevance} />
      </div>
      <div className="drafts">
        <div className="draft">
          <div className="draft-head">
            <span>Message — no demo project</span>
            <button type="button" onClick={() => copy(lead.outreach_drafts.without_demo_project)}>Copy</button>
          </div>
          <p>{lead.outreach_drafts.without_demo_project || '—'}</p>
        </div>
        <div className="draft">
          <div className="draft-head">
            <span>Message — with proposed demo project</span>
            <button type="button" onClick={() => copy(lead.outreach_drafts.with_demo_project)}>Copy</button>
          </div>
          <p>{lead.outreach_drafts.with_demo_project || '—'}</p>
        </div>
      </div>
    </div>
  )
}

function Detail({
  entry,
  onClose,
}: {
  entry: ApplicationEntry
  onClose: () => void
}) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="muted small">{entry.entry_type.replaceAll('_', ' ')}</div>
            <h2>{entry.company}</h2>
            <div className="role">{entry.role_title || 'No fitting role found'}</div>
          </div>
          <button className="close" type="button" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="modal-body">
          <section>
            <h3>Summary</h3>
            <div className="field-grid">
              <Field label="Company summary" value={entry.company_summary} />
              <Field label="Role summary" value={entry.role_summary} />
              <Field label="Value proposition" value={entry.value_proposition} />
              <Field label="Research status" value={entry.research_status} />
              <Field label="Location" value={entry.location} />
              <Field label="Compensation" value={entry.compensation_raw} />
              <Field label="Visa" value={entry.visa_sponsorship} />
              <Field label="Source board" value={entry.source_board} />
              <Field label="Job posting" value={entry.job_url} />
              {entry.company_website && <Field label="Company site" value={entry.company_website} />}
            </div>
          </section>

          <section>
            <h3>Status &amp; history</h3>
            <div className="field-grid">
              <Field label="Current status" value={entry.status} />
              <Field label="Board column" value={columnForStatus(entry.status)} />
              <Field label="Applied at" value={entry.applied_at} />
              <Field label="Prepared at" value={entry.prepared_at} />
              <Field label="Approved by user" value={entry.approved_by_user} />
              <Field label="Approval note" value={entry.approval_note} />
              <Field label="Next action" value={entry.next_action} />
              <Field label="Notes" value={entry.notes} />
            </div>
            <ol className="timeline">
              {(entry.status_history || []).map((item, index) => (
                <li key={`${item.at}-${index}`}>
                  <strong>{item.status?.replaceAll('_', ' ')}</strong>
                  <span className="muted small"> {item.at}</span>
                  <div className="small">{item.note}</div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3>Documents &amp; form answers</h3>
            <div className="field-grid">
              <Field label="Resume path" value={entry.resume_path} />
              <Field label="Cover letter path" value={entry.cover_letter_path} />
            </div>
            {Object.keys(entry.form_answers || {}).length > 0 && (
              <div className="field-grid">
                {Object.entries(entry.form_answers).map(([key, value]) => (
                  <Field key={key} label={key} value={value} />
                ))}
              </div>
            )}
          </section>

          {entry.open_roles?.length > 0 && (
            <section>
              <h3>Open roles recorded</h3>
              {entry.open_roles.map((role) => (
                <div className="subcard" key={role.url || role.title}>
                  <strong>{role.title}</strong>
                  <div className="field-grid">
                    <Field label="Location" value={role.location} />
                    <Field label="Compensation" value={role.compensation_raw} />
                    <Field label="Fit notes" value={role.fit_notes} />
                    <Field label="Entity" value={role.entity_note} />
                  </div>
                  <div className="link-row">
                    <Link href={role.url || null}>Posting</Link>
                  </div>
                </div>
              ))}
            </section>
          )}

          <section>
            <h3>Leads &amp; messages ({entry.leads.length + entry.shared_lead_ids.length})</h3>
            {entry.shared_lead_ids.length > 0 && (
              <p className="small muted">
                Shared lead ids stored on a sibling entry for this company: {entry.shared_lead_ids.join(', ')}
              </p>
            )}
            {entry.leads.length === 0 && <p className="muted">No leads recorded for this role.</p>}
            {entry.leads.map((lead) => <LeadCard key={lead.id} lead={lead} />)}
          </section>

          <section>
            <h3>Potential demo projects ({entry.demo_project_ideas.length})</h3>
            <p className="small muted">
              Proposals only — not built. You build these later on your own; nothing here is a shipped demo (R18).
            </p>
            {entry.demo_project_ideas.length === 0 && <p className="muted">No demo-project ideas recorded.</p>}
            {entry.demo_project_ideas.map((idea) => (
              <div className="subcard" key={idea.id}>
                <div className="subcard-head">
                  <strong>{idea.id}</strong>
                  <span className="badge small">{idea.status}</span>
                </div>
                <div className="field-grid">
                  <Field label="Gap" value={idea.gap} />
                  <Field label="Why it helps" value={idea.why_it_helps} />
                  <Field label="Idea" value={idea.idea} />
                  <Field label="Repo" value={idea.repo_url} />
                </div>
                <div className="link-row">
                  <Link href={idea.evidence_url}>Evidence</Link>
                </div>
              </div>
            ))}
          </section>

          <section>
            <h3>Verification</h3>
            <div className="field-grid">
              <Field label="Checked at" value={entry.verification?.checked_at} />
              <Field label="Source" value={entry.verification?.source_url} />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [data, setData] = useState<TrackerData | null>(null)
  const [selected, setSelected] = useState<ApplicationEntry | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/applications')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json() as Promise<TrackerData>
      })
      .then(setData)
      .catch((reason: unknown) => setError(`Could not load tracker: ${(reason as Error).message}`))
  }, [])

  const entries = data?.applications ?? []

  async function move(id: string, column: ColumnKey) {
    const entry = entries.find((item) => item.id === id)
    if (!entry || busy) return
    const target = targetStatusFor(column)
    if (entry.status === target) {
      setNotice(`${entry.company} is already in that state.`)
      return
    }
    if (target === 'applied') {
      const ok = window.confirm(
        `Mark ${entry.company} — ${entry.role_title || 'research entry'} as APPLIED?\n\n` +
        'Only confirm if you actually submitted this application. The tracker will record the date and append a status-history entry.',
      )
      if (!ok) return
    }

    setBusy(true)
    setError(null)
    try {
      const response = await fetch('/api/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: target, confirmed: target === 'applied' }),
      })
      const result = (await response.json()) as { entry: ApplicationEntry; changed: boolean; error?: string }
      if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`)
      setData((previous) => previous && ({
        ...previous,
        applications: previous.applications.map((item) => item.id === id ? result.entry : item),
      }))
      setSelected((previous) => previous?.id === id ? result.entry : previous)
      setNotice(result.changed
        ? `Moved ${entry.company} to ${COLUMNS.find((c) => c.key === column)!.label}.`
        : 'No change — entry already had that status.')
    } catch (reason) {
      setError(`Move failed: ${(reason as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>Application tracker</h1>
          <p className="muted">Drag a card between columns. Click a card for the full record.</p>
        </div>
        <div className="topbar-meta small">
          <span>{entries.length} entries</span>
          <span>·</span>
          <span>updated {data?.meta.last_updated || '—'}</span>
          <span>·</span>
          <Link href="/api/applications">JSON API</Link>
        </div>
      </header>

      {error && <div className="banner error">{error}</div>}
      {notice && <div className="banner">{notice}</div>}
      {busy && <div className="banner">Saving…</div>}

      {!data ? (
        <p className="loading">Loading applications/applications.json…</p>
      ) : (
        <div className="board">
          {COLUMNS.map((column) => {
            const columnEntries = entries.filter((entry) => columnForStatus(entry.status) === column.key)
            return (
              <section
                key={column.key}
                className={`column ${dragging ? 'drop-target' : ''}`}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault()
                  const id = event.dataTransfer.getData('text/plain')
                  setDragging(null)
                  if (id) void move(id, column.key)
                }}
              >
                <div className="column-head">
                  <h2>{column.label}</h2>
                  <span className="count">{columnEntries.length}</span>
                </div>
                <p className="column-hint small">{column.hint}</p>
                <div className="cards">
                  {columnEntries.map((entry) => (
                    <article
                      key={entry.id}
                      className={`card ${dragging === entry.id ? 'dragging' : ''}`}
                      draggable
                      onDragStart={(event) => {
                        event.dataTransfer.setData('text/plain', entry.id)
                        event.dataTransfer.effectAllowed = 'move'
                        setDragging(entry.id)
                      }}
                      onDragEnd={() => setDragging(null)}
                      onClick={() => setSelected(entry)}
                    >
                      <div className="card-top">
                        <strong className="company">{entry.company}</strong>
                        <span className="badge small">{entry.status.replaceAll('_', ' ')}</span>
                      </div>
                      <div className="role">{entry.role_title || 'Research only — no fitting role'}</div>
                      <div className="card-meta small">{entry.location || entry.source_board || '—'}</div>
                      <div className="card-foot small">
                        {cardCounts(entry).join(' · ') || 'No leads or demo ideas'}
                      </div>
                    </article>
                  ))}
                  {columnEntries.length === 0 && <p className="empty small">Drop a card here</p>}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {selected && <Detail entry={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
