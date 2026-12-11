import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'

const repoRoot = path.resolve(import.meta.dirname, '../..')
const dataFile = path.join(repoRoot, 'applications', 'applications.json')
const backupFile = path.join(repoRoot, 'applications', 'applications.json.bak')

const ALLOWED_STATUSES = new Set([
  'not_applied', 'shortlisted', 'prepared', 'in_preparation',
  'prepared_pending_approval', 'applied', 'applied_accidental',
  'message_sent', 'dropped', 'expired', 'skipped_by_instruction',
  'interviewing', 'rejected', 'accepted',
])

function send(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(payload))
}

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

function readData(): Record<string, any> {
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'))
}

function moveEntry(id: string, target: string, confirmed: boolean) {
  if (!ALLOWED_STATUSES.has(target)) {
    throw new Error(`Unknown status '${target}'`)
  }
  const data = readData()
  const entry = (data.applications as any[]).find((e) => e.id === id)
  if (!entry) throw new Error(`No application with id '${id}'`)
  const from = entry.status as string
  if (from === target) return { entry, changed: false }

  if (target === 'applied' && !confirmed) {
    throw new Error('Confirm the submission before marking an application as applied')
  }

  // Keep one rotating backup before any write (never commit it — see .gitignore).
  fs.copyFileSync(dataFile, backupFile)

  const at = today()
  entry.status_history = entry.status_history || []
  entry.status_history.push({
    status: target,
    at,
    note: `Moved via tracker UI from '${from}' to '${target}' on ${at} (user action).`,
  })
  entry.status = target

  if (target === 'applied') {
    if (!entry.applied_at) entry.applied_at = at
    if (!entry.approved_by_user) {
      entry.approved_by_user = true
      entry.approval_note = `Marked applied via tracker UI; user confirmed submission on ${at} (R18).`
    }
  }

  data.meta.last_updated = at
  const tmp = `${dataFile}.tmp`
  fs.writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
  fs.renameSync(tmp, dataFile)
  return { entry, changed: true }
}

function trackerApi(req: IncomingMessage, res: ServerResponse, next: () => void): void {
  const url = new URL(req.url || '/', 'http://localhost')

  if (url.pathname === '/api/applications' && req.method === 'GET') {
    try {
      send(res, 200, readData())
    } catch (error) {
      send(res, 500, { error: (error as Error).message })
    }
    return
  }

  if (url.pathname === '/api/status' && req.method === 'PATCH') {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
      if (body.length > 1_000_000) req.destroy()
    })
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body) as { id?: string; status?: string; confirmed?: boolean }
        if (!parsed.id || !parsed.status) {
          send(res, 400, { error: 'id and status are required' })
          return
        }
        const result = moveEntry(parsed.id, parsed.status, parsed.confirmed === true)
        send(res, 200, result)
      } catch (error) {
        send(res, 400, { error: (error as Error).message })
      }
    })
    return
  }

  next()
}

const trackerApiPlugin = (): Plugin => ({
  name: 'tracker-api',
  configureServer(server) {
    server.middlewares.use(trackerApi)
  },
  configurePreviewServer(server) {
    server.middlewares.use(trackerApi)
  },
})

export default defineConfig({
  plugins: [react(), trackerApiPlugin()],
})
