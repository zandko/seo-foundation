import type { Violation } from '../../../shared/types'
import { normalizedKey } from '../../helpers'
import type { CrossPageRuleContext } from '../types'
import { createCrossPageViolation } from './common'

export function collectInternalLinkViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const { page } of context.pageResults) {
    for (const link of page.internalLinks) {
      const target = context.byUrlKey.get(normalizedKey(link))
      if (!target)
        continue
      if (target.statusCode >= 400 || target.statusCode === 0)
        violations.push(createCrossPageViolation('SEO-CONTENT-007', `Anomalous internal link target: ${link}`, page))
    }
  }

  return violations
}
