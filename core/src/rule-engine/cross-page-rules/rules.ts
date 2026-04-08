import type { Violation } from '../../shared/types'
import { CROSS_PAGE_COLLECTORS } from './rule-groups'
import type { CrossPageRuleContext } from './types'

export { CROSS_PAGE_COLLECTORS } from './rule-groups'

export function runCrossPageRules(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []
  for (const collector of CROSS_PAGE_COLLECTORS)
    violations.push(...collector(context))
  return violations
}
