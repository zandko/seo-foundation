import { test } from 'node:test'
import { afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'

const auditScriptPath = path.resolve(process.cwd(), '../skills/seo-audit/scripts/audit.cjs')
const tempDirs = []

function makeTempDir(prefix) {
  const dirPath = mkdtempSync(path.join(tmpdir(), prefix))
  tempDirs.push(dirPath)
  return dirPath
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dirPath = tempDirs.pop()
    if (dirPath)
      rmSync(dirPath, { recursive: true, force: true })
  }
})

function runAudit(args, cwd) {
  return spawnSync(
    process.execPath,
    [auditScriptPath, ...args],
    { cwd, encoding: 'utf8' },
  )
}

test('audit should apply severity/blocking metadata from rulemap', () => {
  const rootDir = makeTempDir('sar-audit-severity-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 0.995 },
    rules: [
      {
        id: 'SEO-INDEX-001',
        severity: 'P1',
        blocking: false,
      },
    ],
  }), 'utf8')

  const output = runAudit(
    [
      '--urls',
      urlsPath,
      '--rules',
      rulesPath,
      '--skip-host-audit',
      '--out',
      reportPath,
    ],
    process.cwd(),
  )

  assert.equal(output.status, 0)
  const report = JSON.parse(readFileSync(reportPath, 'utf8'))
  const indexViolation = report.report.violations.find(item => item.ruleId === 'SEO-INDEX-001')
  assert.ok(indexViolation)
  assert.equal(indexViolation.severity, 'P1')
  assert.equal(indexViolation.blocking, false)
})

test('audit should resolve default latest rulemap path', () => {
  const rootDir = makeTempDir('sar-audit-default-rules-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')

  const output = runAudit(
    [
      '--urls',
      urlsPath,
      '--skip-host-audit',
      '--out',
      reportPath,
    ],
    process.cwd(),
  )

  assert.equal(output.status, 0)
  const report = JSON.parse(readFileSync(reportPath, 'utf8'))
  assert.match(report._meta.rulesPath, /rulemaps\/seo-rule-map\.latest\.json$/)
})
