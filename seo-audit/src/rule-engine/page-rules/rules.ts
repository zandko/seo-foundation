import type { Violation } from '../../shared/types'
import { PAGE_RULES } from './rules/index'
import type { PageRuleContext } from './types'

export { PAGE_RULES } from './rules/index'

export function runPageRules(context: PageRuleContext): Violation[] {
  const violations: Violation[] = []
  for (const rule of PAGE_RULES)
    violations.push(...rule(context))
  return violations
}
