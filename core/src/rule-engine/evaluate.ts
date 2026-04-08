import type { CheckPageRecord, SeoReport, Severity, Violation } from '../shared/types'
import { buildCrossPageViolations } from './cross-page'
import { validatePage } from './page'
import { buildScoreSummary, counter } from './score'
import type { PageEvaluationResult } from './types'

interface RuleRuntimeMeta {
  severity: Severity
  blocking: boolean
}

interface EvaluatePagesOptions {
  minPassRate?: number
  ruleMetaById?: Map<string, RuleRuntimeMeta>
}

function applyRuleMeta(
  violations: Violation[],
  ruleMetaById?: Map<string, RuleRuntimeMeta>,
): Violation[] {
  if (!ruleMetaById || ruleMetaById.size === 0)
    return violations

  return violations.map((violation) => {
    const meta = ruleMetaById.get(violation.ruleId)
    if (!meta)
      return violation

    if (violation.severity === meta.severity && violation.blocking === meta.blocking)
      return violation

    return {
      ...violation,
      severity: meta.severity,
      blocking: meta.blocking,
    }
  })
}

export function evaluatePages(
  pages: CheckPageRecord[],
  { minPassRate = 0.995, ruleMetaById }: EvaluatePagesOptions = {},
): SeoReport {
  const pageResults: PageEvaluationResult[] = pages.map((page) => {
    const violations = applyRuleMeta(validatePage(page), ruleMetaById)
    return { page, violations }
  })

  const pageViolations = pageResults.flatMap(item => item.violations)
  const crossPageViolations = applyRuleMeta(buildCrossPageViolations(pageResults), ruleMetaById)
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
