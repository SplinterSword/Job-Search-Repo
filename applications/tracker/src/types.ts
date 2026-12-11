export interface StatusHistoryEntry {
  status: string
  at: string
  note: string
}

export interface Lead {
  id: string
  name: string
  title: string
  profile_url: string | null
  source_url: string | null
  verified_at: string | null
  confidence: string | null
  relevance: string | null
  outreach_status: string
  outreach_drafts: {
    without_demo_project: string | null
    with_demo_project: string | null
  }
}

export interface DemoIdea {
  id: string
  gap: string | null
  evidence_url: string | null
  idea: string | null
  why_it_helps: string | null
  status: string
  repo_url: string | null
}

export interface OpenRole {
  title: string
  url: string | null
  location: string | null
  remote?: boolean
  compensation_raw?: string | null
  posted_at?: string | null
  fit_notes?: string | null
  entity_note?: string | null
}

export interface ApplicationEntry {
  id: string
  entry_type: 'role' | 'research_only'
  company: string
  company_aliases: string[]
  company_website: string | null
  company_summary: string | null
  role_title: string | null
  role_summary: string | null
  job_url: string | null
  source_board: string | null
  location: string | null
  compensation_raw: string | null
  visa_sponsorship: string | null
  status: string
  status_history: StatusHistoryEntry[]
  research_status: string | null
  prepared_at: string | null
  applied_at: string | null
  approved_by_user: boolean
  approval_note: string | null
  resume_path: string | null
  cover_letter_path: string | null
  form_answers: Record<string, unknown>
  value_proposition: string | null
  open_roles: OpenRole[]
  leads: Lead[]
  shared_lead_ids: string[]
  demo_project_ideas: DemoIdea[]
  notes: string | null
  next_action: string | null
  verification: { checked_at?: string; source_url?: string | null } | null
}

export interface TrackerData {
  meta: {
    last_updated: string
    entry_types: string[]
    status_values: string[]
    outreach_status_values: string[]
  }
  applications: ApplicationEntry[]
}
