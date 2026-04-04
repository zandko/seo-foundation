import type { CheckPageRecord, SeoReport } from '../shared/types'
import { buildCrossPageViolations } from './cross-page'
import { validatePage } from './page'
import { buildScoreSummary, counter } from './score'
import type { PageEvaluationResult } from './types'

interface EvaluatePagesOptions {
  minPassRate?: number
}

export function evaluatePages(
  pages: CheckPageRecord[],
  { minPassRate = 0.995 }: EvaluatePagesOptions = {},
): SeoReport {
  const pageResults: PageEvaluationResult[] = pages.map(page => ({ page, violations: validatePage(page) }))
  const pageViolations = pageResults.flatMap(item => item.violations)
  const crossPageViolations = buildCrossPageViolations(pageResults)
  const violations = [...pageViolations, ...crossPageViolations]
  const counts = counter(violations)
  const passed = pageResults.filter(item => item.violations.length === 0).length
  const checked = pages.length
  const passRate = checked === 0 ? 1 : passed / checked
  const passedGate = counts.blocking === 0 && passRate >= minPassRate
  const scores = buildScoreSummary(pageResults)

  return {
    checked,
    passed,
    passRate,
    p0Count: counts.p0,
    p1Count: counts.p1,
    blockingCount: counts.blocking,
    minPassRate,
    passedGate,
    violations,
    scores,
  }
}
