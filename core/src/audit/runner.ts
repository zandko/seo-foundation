import { readJsonFile } from '../shared/fs'
import { extractSeoFieldsFromHtml } from '../html-extractor'
import { DEFAULT_CHECK_USER_AGENT } from '../shared/http'
import { fetchHtmlWithTimeout } from './fetcher'
import { buildCheckPageRecord } from './page-model'
import { summarizeViolationDimensions } from './summary'
import { evaluatePages, parseRuntimeRuleMap, type RuntimeRule, type RuntimeRuleBuckets, type SeverityPenalties } from '../rule-runtime'
import pMap from 'p-map'
import type { CheckPageRecord, CheckSnapshot, SeoReport } from '../shared/types'

interface RunSeoCheckOptions {
  urls: string[]
  rulesPath: string
  timeoutMs?: number
  concurrency?: number
  userAgent?: string
  minPassRate?: number
}

interface RunSeoCheckResult {
  report: SeoReport
  pages: CheckPageRecord[]
  snapshots: CheckSnapshot[]
  minPassRateOverride?: number
  scoreBase: number
  severityPenalties: SeverityPenalties
  runtimeRules: RuntimeRule[]
  ruleBuckets: RuntimeRuleBuckets
}

export async function runSeoCheck({
  urls,
  rulesPath,
  timeoutMs = 10000,
  concurrency = 5,
  userAgent = DEFAULT_CHECK_USER_AGENT,
  minPassRate,
}: RunSeoCheckOptions): Promise<RunSeoCheckResult> {
  const parsedRuleMap = parseRuntimeRuleMap(readJsonFile<unknown>(rulesPath))
  const targetMinPassRate = minPassRate ?? parsedRuleMap.minPassRateFromRuleMap

  const crawled = await pMap(urls, async (targetUrl) => {
    const fetched = await fetchHtmlWithTimeout(targetUrl, { timeoutMs, userAgent })
    const finalUrl = fetched.finalUrl ?? targetUrl
    const extracted = extractSeoFieldsFromHtml(fetched.html ?? '', { baseUrl: finalUrl })
    const page = buildCheckPageRecord({ targetUrl, fetched, extracted })
    const snapshot = {
      targetUrl,
      finalUrl,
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
  }, { concurrency: Math.max(1, concurrency) })

  const pages = crawled.map(item => item.page)
  const snapshots = crawled.map(item => item.snapshot)
  const report: SeoReport = evaluatePages(pages, {
    minPassRate: targetMinPassRate,
    minPassRateOverride: minPassRate,
    runtimeRules: parsedRuleMap.rules,
    scoreBase: parsedRuleMap.scoreBase,
    severityPenalties: parsedRuleMap.severityPenalties,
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
    minPassRateOverride: minPassRate,
    scoreBase: parsedRuleMap.scoreBase,
    severityPenalties: parsedRuleMap.severityPenalties,
    runtimeRules: parsedRuleMap.rules,
    ruleBuckets: parsedRuleMap.buckets,
  }
}
