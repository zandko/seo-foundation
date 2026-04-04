import {
  hasCanonicalQuery,
  isHtmlContentType,
} from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const indexRules: PageRule = (context) => {
  const violations = []

  if (context.page.statusCode !== 200)
    violations.push(createPageViolation(context, 'SEO-INDEX-001', 'P0', `HTTP 状态码异常: ${context.page.statusCode}`))

  if (!isHtmlContentType(context.page.contentType))
    violations.push(createPageViolation(context, 'SEO-INDEX-002', 'P0', `内容类型非 HTML: ${context.page.contentType || '(empty)'}`))

  if (context.indexable && context.hasIndexBlock)
    violations.push(createPageViolation(context, 'SEO-INDEX-003', 'P0', '索引页不应包含 noindex（meta 或 X-Robots-Tag）'))

  if (context.page.hasMetaRefresh)
    violations.push(createPageViolation(context, 'SEO-INDEX-004', 'P1', '不建议使用 meta refresh 跳转'))

  if (context.indexable && context.hasFacetParams && !context.hasIndexBlock && hasCanonicalQuery(context.canonical))
    violations.push(createPageViolation(context, 'SEO-INDEX-005', 'P1', '筛选/排序参数页应 noindex 或 canonical 收敛'))

  return violations
}
