import type { CheckPageRecord, Violation } from '../shared/types'
import { buildPageRuleContext, runPageRules } from './page-rules'

export function validatePage(page: CheckPageRecord): Violation[] {
  const context = buildPageRuleContext(page)
  return runPageRules(context)
}
