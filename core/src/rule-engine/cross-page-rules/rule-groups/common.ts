import type { CheckPageRecord, Violation } from '../../../shared/types'
import type { CrossPageRuleContext } from '../types'
import { createViolation } from '../../violation'

export type CrossPageCollector = (context: CrossPageRuleContext) => Violation[]

export function createCrossPageViolation(
  ruleId: string,
  message: string,
  page: CheckPageRecord,
): Violation {
  return createViolation(ruleId, 'P1', message, page)
}

export function pushViolationForPages(
  violations: Violation[],
  pages: CheckPageRecord[],
  ruleId: string,
  message: string,
): void {
  for (const page of pages)
    violations.push(createCrossPageViolation(ruleId, message, page))
}
