import type { Violation } from '../../../shared/types'
import type { CrossPageRuleContext } from '../types'
import { pushViolationForPages } from './common'

export function collectNormalizeViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const item of context.byApexHost.values()) {
    if (item.modes.size < 2)
      continue
    pushViolationForPages(violations, item.pages, 'SEO-NORMALIZE-002', '同站点存在 www 与非 www 混用')
  }

  for (const item of context.byNormalizedWithoutProtocol.values()) {
    if (item.protocols.size < 2)
      continue
    pushViolationForPages(violations, item.pages, 'SEO-NORMALIZE-003', '同一路径存在 http 与 https 混用')
  }

  return violations
}
