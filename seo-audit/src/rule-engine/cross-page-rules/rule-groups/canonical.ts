import type { Violation } from '../../../shared/types'
import { hasCanonicalQuery, hasNonPageQueryParams } from '../../helpers'
import type { CrossPageRuleContext } from '../types'
import { createCrossPageViolation } from './common'

export function collectCanonicalParamViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const { page } of context.pageResults) {
    if (page.indexable && hasNonPageQueryParams(page.queryParamKeys) && hasCanonicalQuery(page.canonical))
      violations.push(createCrossPageViolation('SEO-CANONICAL-005', '参数页 canonical 建议收敛到无参数主地址', page))
  }

  return violations
}
