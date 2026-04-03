import { evaluatePages, loadJson } from './rule-evaluator.mjs'
import { DEFAULT_CHECK_USER_AGENT } from './check-constants.mjs'
import { fetchHtmlWithTimeout } from './check-fetcher.mjs'
import { extractSeoFieldsFromHtml } from './check-html-extractor.mjs'
import { runWithConcurrencyMap } from './check-map-limit.mjs'
import { buildCheckPageRecord } from './check-page-model.mjs'
import { renderCheckActionsMarkdown } from './check-actions.mjs'
import { summarizeViolationDimensions } from './check-summary.mjs'

export async function runSeoCheck({
  urls,
  rulesPath,
  timeoutMs = 10000,
  concurrency = 5,
  userAgent = DEFAULT_CHECK_USER_AGENT,
  minPassRate,
}) {
  const ruleMap = loadJson(rulesPath)
  const targetMinPassRate = Number(minPassRate || ruleMap?.thresholds?.minPassRate || 0.995)

  const crawled = await runWithConcurrencyMap(urls, concurrency, async (targetUrl) => {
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
  })

  const pages = crawled.map(item => item.page)
  const snapshots = crawled.map(item => item.snapshot)
  const report = evaluatePages(pages, { minPassRate: targetMinPassRate })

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
    remediation: renderCheckActionsMarkdown(report),
  }
}
