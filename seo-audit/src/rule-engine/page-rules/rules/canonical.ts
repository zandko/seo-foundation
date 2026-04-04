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
    violations.push(createPageViolation(context, 'SEO-CONTRACT-002', 'P0', 'canonical 为空'))
    return violations
  }

  if (!isAbsoluteUrl(context.canonical)) {
    violations.push(createPageViolation(context, 'SEO-CANONICAL-001', 'P0', 'canonical 必须是绝对 URL'))
  }
  else if (hasTrackingParams(context.canonical)) {
    violations.push(createPageViolation(context, 'SEO-CANONICAL-002', 'P1', 'canonical 不应包含追踪参数'))
  }

  if (context.page.canonicalCount > 1)
    violations.push(createPageViolation(context, 'SEO-CANONICAL-004', 'P1', 'canonical 标签不应重复输出'))

  if (context.canonicalNormalized && context.finalNormalized && context.canonicalNormalized !== context.finalNormalized)
    violations.push(createPageViolation(context, 'SEO-CANONICAL-003', 'P1', 'canonical 应与最终 URL 归一后保持一致'))

  const pageNumber = pageNumberFromUrl(context.finalUrl)
  if (context.indexable
    && !context.hasIndexBlock
    && context.hasPageParam
    && !context.hasFacetParams
    && pageNumber > 1
    && !canonicalHasSamePageParam(context.canonical, pageNumber)) {
    violations.push(createPageViolation(context, 'SEO-CANONICAL-006', 'P1', '分页页 canonical 建议保留当前页码参数'))
  }

  return violations
}
