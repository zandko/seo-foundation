import { runCrossPageRuntimeRules } from './cross-page'
import { buildCrossPageRuleContext, buildPageRuleContext, type PageEvaluationResult } from './context'
import { evaluateGateRuntimeRules } from './gate'
import { runPageRuntimeRules } from './page'
import { splitRuntimeRules, type RuntimeRule } from './types'
import type { CheckPageRecord, SeoReport, Violation } from '../shared/types'
import { buildScoreSummary, counter, type SeverityPenalties } from './score'

interface EvaluatePagesOptions {
  minPassRate: number
  minPassRateOverride?: number
  runtimeRules?: RuntimeRule[]
  scoreBase: number
  severityPenalties: SeverityPenalties
}

function countPassedPages(pages: CheckPageRecord[], violations: Violation[]): number {
  if (pages.length === 0)
    return 0

  const failedUrls = new Set(
    violations
      .map(item => item.url)
      .filter(Boolean),
  )

  return pages.filter(page => !failedUrls.has(page.url)).length
}

export function evaluatePages(
  pages: CheckPageRecord[],
  { minPassRate, minPassRateOverride, runtimeRules = [], scoreBase, severityPenalties }: EvaluatePagesOptions,
): SeoReport {
  const { pageRules, crossPageRules, gateRules } = splitRuntimeRules(runtimeRules)

  const pageResults: PageEvaluationResult[] = pages.map((page) => {
    const context = buildPageRuleContext(page)
    const violations = runPageRuntimeRules(context, pageRules)
    return { page, violations }
  })

  const pageViolations = pageResults.flatMap(item => item.violations)
  const crossPageContext = buildCrossPageRuleContext(pageResults)
  const crossPageViolations = runCrossPageRuntimeRules(crossPageContext, crossPageRules)
  const violations = [...pageViolations, ...crossPageViolations]
  const counts = counter(violations)
  const passed = countPassedPages(pages, violations)
  const checked = pages.length
  const passRate = checked === 0 ? 1 : passed / checked
  const passedGate = evaluateGateRuntimeRules({
    p0Count: counts.p0,
    p1Count: counts.p1,
    p2Count: counts.p2,
    blockingCount: counts.blocking,
    passRate,
    minPassRateOverride,
  }, gateRules)
  const scores = buildScoreSummary(pages, violations, runtimeRules, scoreBase, severityPenalties)

  return {
    checked,
    passed,
    passRate,
    p0Count: counts.p0,
    p1Count: counts.p1,
    p2Count: counts.p2,
    blockingCount: counts.blocking,
    minPassRate,
    passedGate,
    violations,
    scores,
  }
}
