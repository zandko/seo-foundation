import {
  hasCanonicalQuery,
  isHtmlContentType,
} from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const indexRules: PageRule = (context) => {
  const violations = []

  if (context.page.statusCode !== 200)
    violations.push(createPageViolation(context, 'SEO-INDEX-001', 'P0', `Anomalous HTTP status code: ${context.page.statusCode}`))

  if (!isHtmlContentType(context.page.contentType))
    violations.push(createPageViolation(context, 'SEO-INDEX-002', 'P0', `Content type is not HTML: ${context.page.contentType || '(empty)'}`))

  if (context.indexable && context.hasIndexBlock)
    violations.push(createPageViolation(context, 'SEO-INDEX-003', 'P0', 'Indexable page should not contain noindex (meta or X-Robots-Tag)'))

  if (context.page.hasMetaRefresh)
    violations.push(createPageViolation(context, 'SEO-INDEX-004', 'P1', 'Use of meta refresh for redirection is discouraged'))

  if (context.indexable && context.hasFacetParams && !context.hasIndexBlock && hasCanonicalQuery(context.canonical))
    violations.push(createPageViolation(context, 'SEO-INDEX-005', 'P1', 'Filter/sort parameter pages should be noindex or have canonical converged'))

  return violations
}
