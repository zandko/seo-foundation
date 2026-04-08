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
    thresholds: { minPassRate: 0.995, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-INDEX-001',
        category: 'index',
        severity: 'P2',
        blocking: false,
        runtime: {
          scope: 'page',
          evaluator: 'status_code_is_200',
        },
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
  assert.equal(indexViolation.severity, 'P2')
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

test('audit should fail when rulemap references unknown runtime evaluators', () => {
  const rootDir = makeTempDir('sar-audit-unknown-runtime-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 0.995, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-INDEX-001',
        category: 'index',
        severity: 'P0',
        blocking: true,
        runtime: {
          scope: 'page',
          evaluator: 'unknown_evaluator',
        },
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

  assert.notEqual(output.status, 0)
  const combined = `${output.stdout}\n${output.stderr}`
  assert.match(combined, /unknown runtime evaluators in rulemap/)
})

test('audit should fail when rulemap runtime params are invalid', () => {
  const rootDir = makeTempDir('sar-audit-invalid-runtime-params-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 0.995, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-REDIRECT-001',
        category: 'redirect',
        severity: 'P1',
        blocking: false,
        runtime: {
          scope: 'page',
          evaluator: 'redirect_hops_max',
        },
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

  assert.notEqual(output.status, 0)
  const combined = `${output.stdout}\n${output.stderr}`
  assert.match(combined, /invalid runtime params in rulemap/)
})

test('audit should fail when rulemap threshold minPassRate is out of range', () => {
  const rootDir = makeTempDir('sar-audit-invalid-threshold-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 1.5, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-INDEX-001',
        category: 'index',
        severity: 'P0',
        blocking: true,
        runtime: {
          scope: 'page',
          evaluator: 'status_code_is_200',
        },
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

  assert.notEqual(output.status, 0)
  const combined = `${output.stdout}\n${output.stderr}`
  assert.match(combined, /minPassRate|Too big|less than or equal to 1/)
})

test('audit should fail when rule scope and category are inconsistent', () => {
  const rootDir = makeTempDir('sar-audit-invalid-scope-category-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 0.995, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-HOST-001',
        category: 'contract',
        severity: 'P1',
        blocking: false,
        runtime: {
          scope: 'host',
          evaluator: 'robots_accessible',
        },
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

  assert.notEqual(output.status, 0)
  const combined = `${output.stdout}\n${output.stderr}`
  assert.match(combined, /invalid scope\/category combinations in rulemap/)
})

test('audit should fail when cli min-pass-rate is out of range', () => {
  const rootDir = makeTempDir('sar-audit-invalid-cli-min-pass-rate-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')

  const output = runAudit(
    [
      '--urls',
      urlsPath,
      '--skip-host-audit',
      '--min-pass-rate',
      '1.5',
      '--out',
      reportPath,
    ],
    process.cwd(),
  )

  assert.notEqual(output.status, 0)
  const combined = `${output.stdout}\n${output.stderr}`
  assert.match(combined, /min-pass-rate|max/i)
})

test('audit should ignore invalid --ai-model when ai remediation is disabled', () => {
  const rootDir = makeTempDir('sar-audit-ai-model-disabled-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')

  const output = runAudit(
    [
      '--urls',
      urlsPath,
      '--skip-host-audit',
      '--ai-model',
      'invalid-model',
      '--out',
      reportPath,
    ],
    process.cwd(),
  )

  assert.equal(output.status, 0)
})

test('audit should validate --ai-model when ai remediation is enabled', () => {
  const rootDir = makeTempDir('sar-audit-ai-model-enabled-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')

  const output = runAudit(
    [
      '--urls',
      urlsPath,
      '--skip-host-audit',
      '--ai-remediation',
      '--ai-model',
      'invalid-model',
      '--out',
      reportPath,
    ],
    process.cwd(),
  )

  assert.notEqual(output.status, 0)
  const combined = `${output.stdout}\n${output.stderr}`
  assert.match(combined, /invalid --ai-model|unknown model/i)
})

test('audit should skip host audit when no host rules are enabled by rulemap', () => {
  const rootDir = makeTempDir('sar-audit-no-host-rules-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 0.995, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-INDEX-001',
        category: 'index',
        severity: 'P0',
        blocking: true,
        runtime: {
          scope: 'page',
          evaluator: 'status_code_is_200',
        },
      },
    ],
  }), 'utf8')

  const output = runAudit(
    [
      '--urls',
      urlsPath,
      '--rules',
      rulesPath,
      '--out',
      reportPath,
    ],
    process.cwd(),
  )

  assert.equal(output.status, 0)
  const report = JSON.parse(readFileSync(reportPath, 'utf8'))
  assert.equal(report.hostAudit.summary.hostCount, 0)
  assert.equal(report.hostAudit.summary.warningCount, 0)
  assert.deepEqual(report.hostAudit.checks, [])
})

test('audit should execute SEO-CONTRACT-002 when enabled alone', () => {
  const rootDir = makeTempDir('sar-audit-contract-002-')
  const urlsPath = path.join(rootDir, 'urls.txt')
  const rulesPath = path.join(rootDir, 'rules.json')
  const reportPath = path.join(rootDir, 'audit-report.json')

  writeFileSync(urlsPath, 'http://127.0.0.1:9/\n', 'utf8')
  writeFileSync(rulesPath, JSON.stringify({
    thresholds: { minPassRate: 0.995, scoreBase: 100, severityPenalties: { p0: 4, p1: 2, p2: 1 } },
    rules: [
      {
        id: 'SEO-CONTRACT-002',
        category: 'contract',
        severity: 'P0',
        blocking: true,
        runtime: {
          scope: 'page',
          evaluator: 'canonical_non_empty',
        },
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
  const violation = report.report.violations.find(item => item.ruleId === 'SEO-CONTRACT-002')
  assert.ok(violation)
})
