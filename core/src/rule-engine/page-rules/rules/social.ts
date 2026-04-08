import { nonEmpty } from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const socialRules: PageRule = (context) => {
  const violations = []

  if (context.indexable && (!nonEmpty(context.page.ogTitle) || !nonEmpty(context.page.ogDescription)))
    violations.push(createPageViolation(context, 'SEO-SOCIAL-001', 'P1', 'Indexable pages are recommended to supplement missing og:title and og:description'))

  if (context.indexable && !nonEmpty(context.page.twitterCard))
    violations.push(createPageViolation(context, 'SEO-SOCIAL-002', 'P1', 'Indexable pages are recommended to supplement missing twitter:card'))

  return violations
}
