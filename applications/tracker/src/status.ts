import type { ApplicationEntry } from './types'

export const COLUMNS = [
  { key: 'not_submitted', label: 'Not submitted', status: 'not_applied', hint: 'Researching, prepared or skipped — never submitted' },
  { key: 'applied', label: 'Applied', status: 'applied', hint: 'Submitted or messaged' },
  { key: 'interviewing', label: 'Interviewing', status: 'interviewing', hint: 'In conversation' },
  { key: 'rejected', label: 'Rejected', status: 'rejected', hint: 'Company declined' },
  { key: 'accepted', label: 'Accepted', status: 'accepted', hint: 'Offer accepted' },
] as const

export type ColumnKey = (typeof COLUMNS)[number]['key']

const NOT_SUBMITTED = new Set([
  'not_applied', 'shortlisted', 'prepared', 'in_preparation',
  'prepared_pending_approval', 'skipped_by_instruction', 'dropped', 'expired',
])

const APPLIED = new Set(['applied', 'applied_accidental', 'message_sent'])

export function columnForStatus(status: string): ColumnKey {
  if (NOT_SUBMITTED.has(status)) return 'not_submitted'
  if (APPLIED.has(status)) return 'applied'
  if (status === 'interviewing') return 'interviewing'
  if (status === 'rejected') return 'rejected'
  if (status === 'accepted') return 'accepted'
  return 'not_submitted'
}

export function targetStatusFor(column: ColumnKey): string {
  return COLUMNS.find((c) => c.key === column)!.status
}

export function cardCounts(entry: ApplicationEntry): string[] {
  const parts: string[] = []
  if (entry.leads.length) parts.push(`${entry.leads.length} lead${entry.leads.length === 1 ? '' : 's'}`)
  const shared = entry.shared_lead_ids.length
  if (shared) parts.push(`${shared} shared lead${shared === 1 ? '' : 's'}`)
  if (entry.demo_project_ideas.length) parts.push(`${entry.demo_project_ideas.length} demo idea${entry.demo_project_ideas.length === 1 ? '' : 's'}`)
  return parts
}

function redactPaths(text: string): string {
  return text
    .replace(/applications\/resumes\/[^\s,;()]+/g, '[resume]')
    .replace(/applications\/cover-letters\/[^\s,;()]+/g, '[cover letter]')
}

export function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  const text = typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)
  return redactPaths(text)
}
