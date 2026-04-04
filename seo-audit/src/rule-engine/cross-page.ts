import type { Violation } from '../shared/types'
import type { PageEvaluationResult } from './types'
import { buildCrossPageRuleContext, runCrossPageRules } from './cross-page-rules'

export function buildCrossPageViolations(pageResults: PageEvaluationResult[]): Violation[] {
  const context = buildCrossPageRuleContext(pageResults)
  return runCrossPageRules(context)
}
