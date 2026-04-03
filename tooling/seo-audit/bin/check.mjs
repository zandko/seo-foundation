#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from '../src/args.mjs'
import { runSeoCheck } from '../src/check-runner.mjs'
import { readUrlsFromFile } from '../src/check-input.mjs'
import { loadBuiltUrlsFromFile } from '../src/build-urls.mjs'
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
  console.log('Usage: check (--urls <urls.txt> | --routes <routes.json>) [--origin https://www.example.com] [--rules <rulemap.json>] [--output-root .outputs] [--project <name>] [--out <path>] [--fail-on-gate]')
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

  const reportArtifact = {
    _meta: {
      project: projectName,
      generatedAt: new Date().toISOString(),
      checkedUrls: urls.length,
      rulesPath,
    },
    summary: {
      checked: result.report.checked,
      passRate: result.report.passRate,
      p0Count: result.report.p0Count,
      p1Count: result.report.p1Count,
      passedGate: result.report.passedGate,
      crawlSummary: result.report.crawlSummary,
      dimensionSummary: result.report.dimensionSummary,
    },
    report: result.report,
    pages: result.pages,
    snapshots: result.snapshots,
    remediation: result.remediation,
  }
  writeJsonFile(outPath, reportArtifact)
  fs.writeFileSync(remediationPath, result.remediation, 'utf8')

  console.log(`[check] urls=${urls.length} passRate=${(result.report.passRate * 100).toFixed(2)}% p0=${result.report.p0Count} p1=${result.report.p1Count} result=${result.report.passedGate ? 'PASS' : 'FAIL'}`)
  console.log(`[check] out=${outPath}`)
  console.log(`[check] actions=${remediationPath}`)

  if (failOnGate && !result.report.passedGate)
    process.exit(1)
}

main()
