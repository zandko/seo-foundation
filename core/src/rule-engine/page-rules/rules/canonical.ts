import {
  canonicalHasSamePageParam,
  hasTrackingParams,
  isAbsoluteUrl,
  nonEmpty,
  pageNumberFromUrl,
} from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const canonicalRules: PageRule = (context) => {
  const violations = []

  if (!nonEmpty(context.canonical)) {
    violations.push(createPageViolation(context, 'SEO-CONTRACT-002', 'P0', 'canonical is empty'))
    return violations
  }

  if (!isAbsoluteUrl(context.canonical)) {
    violations.push(createPageViolation(context, 'SEO-CANONICAL-001', 'P0', 'canonical must be an absolute URL'))
  }
  else if (hasTrackingParams(context.canonical)) {
    violations.push(createPageViolation(context, 'SEO-CANONICAL-002', 'P1', 'canonical should not contain tracking parameters'))
  }

  if (context.page.canonicalCount > 1)
    violations.push(createPageViolation(context, 'SEO-CANONICAL-004', 'P1', 'canonical tag should not be output repeatedly'))

  if (context.canonicalNormalized && context.finalNormalized && context.canonicalNormalized !== context.finalNormalized)
    violations.push(createPageViolation(context, 'SEO-CANONICAL-003', 'P1', 'canonical should match the final URL after normalization'))

  const pageNumber = pageNumberFromUrl(context.finalUrl)
  if (context.indexable
    && !context.hasIndexBlock
    && context.hasPageParam
    && !context.hasFacetParams
    && pageNumber > 1
    && !canonicalHasSamePageParam(context.canonical, pageNumber)) {
    violations.push(createPageViolation(context, 'SEO-CANONICAL-006', 'P1', 'Pagination page canonical is recommended to retain the current page number parameter'))
  }

  return violations
}
