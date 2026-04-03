#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from '../src/args.mjs'
import { runSeoCheck } from '../src/check-runner.mjs'
import { readUrlsFromFile } from '../src/check-input.mjs'
import { loadBuiltUrlsFromFile } from '../src/build-urls.mjs'
import { collectHostAudit, applyHostRules, renderHostAuditMarkdown } from '../src/host-audit.mjs'
import { summarizeViolationDimensions } from '../src/check-summary.mjs'
import {
  resolveWorkspaceRoot,
  deriveProjectKeyFromRoutes,
  deriveProjectKeyFromUrls,
  resolveArtifactRoot,
  resolveProjectArtifactPath,
  toSafeSlug,
  writeJsonFile,
} from '../src/artifact-layout.mjs'

function usage() {
  console.log('Usage: check (--urls <urls.txt> | --routes <routes.json>) [--origin https://www.example.com] [--rules <rulemap.json>] [--output-root .outputs] [--project <name>] [--out <path>] [--skip-host-audit] [--fail-on-gate]')
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.help || args.h) {
    usage()
    process.exit(0)
  }

  if (!args.urls && !args.routes) {
    usage()
    process.exit(2)
  }

  const cwd = process.cwd()
  const workspaceRoot = resolveWorkspaceRoot(cwd)
  const rulesPath = args.rules
    ? path.resolve(cwd, String(args.rules))
    : path.resolve(workspaceRoot, 'rulemaps/seo-rule-map.latest.json')
  const outputRoot = resolveArtifactRoot(workspaceRoot, String(args['output-root'] || '.outputs'))
  const origin = String(args.origin || '')
  const timeoutMs = Number(args['timeout-ms'] || 10000)
  const concurrency = Number(args.concurrency || 5)
  const maxPages = Number(args['max-pages'] || 0)
  const minPassRate = Number(args['min-pass-rate'] || 0)
  const userAgent = String(args['user-agent'] || '')
  const skipHostAudit = Boolean(args['skip-host-audit'])
  const failOnGate = Boolean(args['fail-on-gate'])

  const fromText = args.urls
    ? readUrlsFromFile(path.resolve(cwd, String(args.urls)), { origin, maxPages })
    : []
  const fromConfig = args.routes
    ? loadBuiltUrlsFromFile(path.resolve(cwd, String(args.routes)), { originOverride: origin, maxUrls: maxPages })
    : []
  const urls = [...new Set([...fromText, ...fromConfig])]
  if (urls.length === 0) {
    console.error('[check] no valid urls found')
    process.exit(2)
  }

  const projectName = toSafeSlug(
    String(args.project || '')
      || (args.routes ? deriveProjectKeyFromRoutes(path.resolve(cwd, String(args.routes))) : '')
      || deriveProjectKeyFromUrls(urls),
    'project',
  )
  const outPath = args.out
    ? path.resolve(cwd, String(args.out))
    : resolveProjectArtifactPath(outputRoot, projectName, 'check-report.json')
  const remediationPath = path.join(path.dirname(outPath), 'check-actions.md')

  const result = await runSeoCheck({
    urls,
    rulesPath,
    timeoutMs,
    concurrency,
    userAgent: userAgent || undefined,
    minPassRate: minPassRate > 0 ? minPassRate : undefined,
  })
  const hostAudit = skipHostAudit
    ? { summary: { hostCount: 0, robotsOkCount: 0, sitemapOkCount: 0, warningCount: 0 }, checks: [] }
    : await collectHostAudit(urls, { timeoutMs, maxBytes: 300000, userAgent: userAgent || undefined })
  const mergedReport = applyHostRules(result.report, hostAudit)
  mergedReport.dimensionSummary = summarizeViolationDimensions(mergedReport.violations)
  const hostAuditMarkdown = renderHostAuditMarkdown(hostAudit)
  const remediation = hostAuditMarkdown ? `${result.remediation}\n${hostAuditMarkdown}` : result.remediation

  const reportArtifact = {
    _meta: {
      project: projectName,
      generatedAt: new Date().toISOString(),
      checkedUrls: urls.length,
      rulesPath,
    },
    summary: {
      checked: result.report.checked,
      passRate: mergedReport.passRate,
      p0Count: mergedReport.p0Count,
      p1Count: mergedReport.p1Count,
      passedGate: mergedReport.passedGate,
      scores: mergedReport.scores,
      hostAudit: hostAudit.summary,
      crawlSummary: mergedReport.crawlSummary,
      dimensionSummary: mergedReport.dimensionSummary,
    },
    report: mergedReport,
    pages: result.pages,
    snapshots: result.snapshots,
    hostAudit,
    remediation,
  }
  writeJsonFile(outPath, reportArtifact)
  fs.writeFileSync(remediationPath, remediation, 'utf8')

  console.log(`[check] urls=${urls.length} passRate=${(mergedReport.passRate * 100).toFixed(2)}% p0=${mergedReport.p0Count} p1=${mergedReport.p1Count} seoScore=${mergedReport?.scores?.seoScoreAvg ?? 0} aiScore=${mergedReport?.scores?.aiReadinessScoreAvg ?? 0} result=${mergedReport.passedGate ? 'PASS' : 'FAIL'}`)
  console.log(`[check] out=${outPath}`)
  console.log(`[check] actions=${remediationPath}`)

  if (failOnGate && !mergedReport.passedGate)
    process.exit(1)
}

main()
