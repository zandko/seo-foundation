import type { Severity, Violation } from '../../../shared/types'
import { createViolation } from '../../violation'
import type { PageRuleContext } from '../types'

export function createPageViolation(
  context: PageRuleContext,
  ruleId: string,
  severity: Severity,
  message: string,
): Violation {
  return createViolation(ruleId, severity, message, context.page)
}
