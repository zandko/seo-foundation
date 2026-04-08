import { VALID_PAGE_TYPE_SET } from '../../../shared/page-types'
import { hasRobotsConflict, nonEmpty } from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const contractRules: PageRule = (context) => {
  const violations = []

  if (!VALID_PAGE_TYPE_SET.has(context.pageType))
    violations.push(createPageViolation(context, 'SEO-CONTRACT-005', 'P0', `Invalid pageType: ${context.pageType}`))

  if (!nonEmpty(context.page.title))
    violations.push(createPageViolation(context, 'SEO-CONTRACT-001', 'P0', 'title is empty'))

  if (context.indexable && !nonEmpty(context.page.description))
    violations.push(createPageViolation(context, 'SEO-CONTRACT-003', 'P0', 'description is empty on indexable page'))

  if (hasRobotsConflict(context.page.robots))
    violations.push(createPageViolation(context, 'SEO-CONTRACT-004', 'P0', 'robots instruction conflict'))

  return violations
}
