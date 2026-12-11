#!/usr/bin/env node
// Convert a base.docx-derived resume into a one-page PDF for application forms
// that reject DOCX. Uses docx-preview + the locally installed Chromium.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'

const require = createRequire(import.meta.url)
const docxPreviewScript = require.resolve('docx-preview')
const jszipScript = path.join(path.dirname(require.resolve('jszip')), '..', 'dist', 'jszip.min.js')
if (!fs.existsSync(jszipScript)) fail(`JSZip browser bundle not found: ${jszipScript}`)

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(scriptDir, '../../..')
const resumesRoot = path.join(repoRoot, 'applications', 'resumes')

const args = process.argv.slice(2)
const force = args.includes('--force')
const positional = args.filter((arg) => arg !== '--force')

function fail(message) {
  console.error(`Error: ${message}`)
  process.exit(1)
}

function docxText(file) {
  const xml = execFileSync('unzip', ['-p', file, 'word/document.xml'], { encoding: 'utf8' })
  const matches = [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)]
  return matches
    .map((match) => match[1]
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/<[^>]+>/g, ''))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function similarity(a, b) {
  const words = (text) => new Set(text.split(/\s+/).filter(Boolean))
  const left = words(a)
  const right = words(b)
  if (!left.size || !right.size) return 0
  let shared = 0
  for (const word of left) if (right.has(word)) shared += 1
  return shared / Math.max(left.size, right.size)
}

async function main() {
  if (positional.length === 0 || positional.length > 2) {
    fail('usage: bun run convert:pdf -- <resume.docx> [output.pdf] [--force]')
  }

  const docxPath = path.resolve(process.cwd(), positional[0])
  if (!docxPath.toLowerCase().endsWith('.docx')) fail('input must be a .docx resume')
  if (!docxPath.startsWith(`${resumesRoot}${path.sep}`)) {
    fail(`input must be inside ${resumesRoot}`)
  }
  if (!fs.existsSync(docxPath) || !fs.statSync(docxPath).isFile()) fail(`not found: ${docxPath}`)

  const outputPath = positional[1]
    ? path.resolve(process.cwd(), positional[1])
    : docxPath.replace(/\.docx$/i, '.pdf')

  if (fs.existsSync(outputPath) && !force) {
    fail(`output already exists: ${outputPath} (pass --force to replace it)`)
  }
  fs.mkdirSync(path.dirname(outputPath), { recursive: true })

  const bytes = fs.readFileSync(docxPath)
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 1400 } })
    await page.setContent(`<!doctype html>
<html><head><style>
  @page { size: Letter; margin: 0; }
  html, body { margin: 0; padding: 0; background: transparent; }
  #doc { background: transparent; }
  .docx-print-wrapper { background: transparent !important; padding: 0 !important; margin: 0 !important; display: block !important; }
  .docx-print-wrapper > section.docx-print { box-shadow: none !important; margin: 0 !important; width: 100% !important; background: white !important; }
  .docx-print { color: #000; hyphens: auto; }
  p[class*="_listparagraph"]::before { content: "•" !important; display: inline-block !important; width: 1.1em !important; margin-left: -1.1em !important; font-family: Calibri, Arial, sans-serif !important; }
</style></head><body><div id="doc"></div></body></html>`)
    await page.addScriptTag({ path: jszipScript })
    await page.addScriptTag({ path: docxPreviewScript })
    await page.evaluate(async (base64) => {
      const binary = atob(base64)
      const data = new Uint8Array(binary.length)
      for (let index = 0; index < binary.length; index += 1) data[index] = binary.charCodeAt(index)
      const container = document.getElementById('doc')
      await window.docx.renderAsync(data, container, container, { className: 'docx-print' })
    }, bytes.toString('base64'))

    await page.pdf({
      path: outputPath,
      format: 'Letter',
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: '0.45in', right: '0.45in', bottom: '0.45in', left: '0.45in' },
    })
  } finally {
    await browser.close()
  }

  const info = execFileSync('pdfinfo', [outputPath], { encoding: 'utf8' })
  const pageMatch = info.match(/^Pages:\s+(\d+)/m)
  const pages = pageMatch ? Number(pageMatch[1]) : 0
  const pdfText = execFileSync('pdftotext', [outputPath, '-'], { encoding: 'utf8' })
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
  const score = similarity(docxText(docxPath), pdfText)

  console.log(`PDF: ${outputPath}`)
  console.log(`Pages: ${pages} (expected 1)`)
  console.log(`Text overlap with DOCX: ${(score * 100).toFixed(1)}% (expected >=80%)`)
  if (pages !== 1 || score < 0.8) {
    console.error('Conversion validation FAILED — inspect the PDF before submitting it.')
    process.exit(2)
  }
  console.log('Conversion validated.')
}

main().catch((error) => fail(error.message))
