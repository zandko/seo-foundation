import type { Violation } from '../../../shared/types'
import type { CrossPageRuleContext } from '../types'
import { pushViolationForPages } from './common'

export function collectNormalizeViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const item of context.byApexHost.values()) {
    if (item.modes.size < 2)
      continue
    pushViolationForPages(violations, item.pages, 'SEO-NORMALIZE-002', 'Mixing www and non-www versions within the same site')
  }

  for (const item of context.byNormalizedWithoutProtocol.values()) {
    if (item.protocols.size < 2)
      continue
    pushViolationForPages(violations, item.pages, 'SEO-NORMALIZE-003', 'Mixing HTTP and HTTPS protocols for the same path')
  }

  return violations
}
