import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const tsxLoaderPath = path.join(process.cwd(), 'node_modules', 'tsx', 'dist', 'loader.mjs')

function runScript(script) {
  return spawnSync(
    process.execPath,
    ['--import', tsxLoaderPath, '-e', script],
    {
      cwd: process.cwd(),
      encoding: 'utf8',
    },
  )
}

test('host rules should only run when enabled by rulemap IDs', () => {
  const code = `
import { applyHostRules } from './src/host-audit/rules.ts'

const baseReport = {
  checked: 1,
  passed: 1,
  passRate: 1,
  p0Count: 0,
  p1Count: 0,
  p2Count: 0,
  blockingCount: 0,
  minPassRate: 0.995,
  passedGate: true,
  violations: [],
  scores: { seoScoreAvg: 100, pages: [] },
}

const hostAudit = {
  summary: { hostCount: 1, robotsOkCount: 0, sitemapOkCount: 1, warningCount: 1 },
  checks: [
    {
      origin: 'https://example.com',
      robots: {
        ok: false,
        status: 404,
        finalUrl: 'https://example.com/robots.txt',
        error: '',
        hasGlobalDisallow: false,
        blocksStatic: false,
      },
      sitemap: {
        ok: true,
        status: 200,
        sourceUrl: 'https://example.com/sitemap.xml',
        finalUrl: 'https://example.com/sitemap.xml',
        error: '',
        isXml: true,
        locCount: 1,
        coverageRatio: 1,
      },
      warnings: [
        {
          ruleId: 'SEO-HOST-001',
          message: 'robots.txt is inaccessible',
        },
      ],
    },
  ],
}

const hostRules = [
  {
    id: 'SEO-HOST-001',
    category: 'host',
    severity: 'P1',
    blocking: false,
    runtime: {
      scope: 'host',
      evaluator: 'robots_accessible',
    },
  },
]

const severityPenalties = { p0: 4, p1: 2, p2: 1 }

const withoutHostRule = applyHostRules(baseReport, hostAudit, { hostRules: [], scoreBase: 100, severityPenalties })
const withHostRule = applyHostRules(baseReport, hostAudit, { hostRules, scoreBase: 100, severityPenalties })

console.log(JSON.stringify({
  withoutHostRuleCount: withoutHostRule.violations.length,
  withHostRuleCount: withHostRule.violations.length,
  withHostRuleId: withHostRule.violations[0]?.ruleId || '',
}))
`

  const output = runScript(code)
  assert.equal(output.status, 0, output.stderr)

  const parsed = JSON.parse(output.stdout.trim())
  assert.equal(parsed.withoutHostRuleCount, 0)
  assert.equal(parsed.withHostRuleCount, 1)
  assert.equal(parsed.withHostRuleId, 'SEO-HOST-001')
})
