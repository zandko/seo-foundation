import { readJsonFile } from '../shared/fs'
import { extractSeoFieldsFromHtml } from '../html-extractor'
import { evaluatePages } from '../rule-engine'
import { DEFAULT_CHECK_USER_AGENT } from './constants'
import { fetchHtmlWithTimeout } from './fetcher'
import { buildCheckPageRecord } from './page-model'
import { summarizeViolationDimensions } from './summary'
import pMap from 'p-map'
import { z } from 'zod'
import type { CheckPageRecord, CheckSnapshot, SeoReport, Severity } from '../shared/types'

interface RunSeoCheckOptions {
  urls: string[]
  rulesPath: string
  timeoutMs?: number
  concurrency?: number
  userAgent?: string
  minPassRate?: number
}

const ruleMapSchema = z.object({
  thresholds: z.object({
    minPassRate: z.number().optional(),
  }).optional(),
  rules: z.array(z.object({
    id: z.string().trim().min(1),
    severity: z.enum(['P0', 'P1']),
    blocking: z.boolean().optional(),
  })).optional(),
})

interface RunSeoCheckResult {
  report: SeoReport
  pages: CheckPageRecord[]
  snapshots: CheckSnapshot[]
}

function toRuleMetaById(
  rules: Array<{ id: string, severity: Severity, blocking?: boolean }> = [],
): Map<string, { severity: Severity, blocking: boolean }> {
  return new Map(
    rules.map(rule => [
      rule.id,
      {
        severity: rule.severity,
        blocking: rule.blocking ?? rule.severity === 'P0',
      },
    ]),
  )
}

export async function runSeoCheck({
  urls,
  rulesPath,
  timeoutMs = 10000,
  concurrency = 5,
  userAgent = DEFAULT_CHECK_USER_AGENT,
  minPassRate,
}: RunSeoCheckOptions): Promise<RunSeoCheckResult> {
  const ruleMap = ruleMapSchema.parse(readJsonFile<unknown>(rulesPath))
  const targetMinPassRate = minPassRate || ruleMap.thresholds?.minPassRate || 0.995
  const ruleMetaById = toRuleMetaById(ruleMap.rules)

  const crawled = await pMap(urls, async (targetUrl) => {
    const fetched = await fetchHtmlWithTimeout(targetUrl, { timeoutMs, userAgent })
    const extracted = extractSeoFieldsFromHtml(fetched.html || '', { baseUrl: fetched.finalUrl || targetUrl })
    const page = buildCheckPageRecord({ targetUrl, fetched, extracted })
    const snapshot = {
      targetUrl,
      finalUrl: fetched.finalUrl || targetUrl,
      status: fetched.status,
      ok: fetched.ok,
      error: fetched.error,
      contentType: fetched.contentType,
      xRobotsTag: fetched.xRobotsTag,
      responseTimeMs: fetched.responseTimeMs,
      htmlBytes: fetched.htmlBytes,
      redirectCount: fetched.redirectCount,
      redirectChain: fetched.redirectChain,
      ...extracted,
      pageType: page.pageType,
      indexable: page.indexable,
    }
    return { page, snapshot }
  }, { concurrency: Math.max(1, concurrency || 1) })

  const pages = crawled.map(item => item.page)
  const snapshots = crawled.map(item => item.snapshot)
  const report: SeoReport = evaluatePages(pages, {
    minPassRate: targetMinPassRate,
    ruleMetaById,
  })

  const fetchedCount = snapshots.filter(item => item.ok).length
  const failedCount = snapshots.length - fetchedCount
  const non200Count = snapshots.filter(item => item.ok && item.status >= 400).length

  report.crawlSummary = {
    total: snapshots.length,
    fetched: fetchedCount,
    failed: failedCount,
    non200: non200Count,
  }
  report.dimensionSummary = summarizeViolationDimensions(report.violations)

  return {
    report,
    pages,
    snapshots,
  }
}
