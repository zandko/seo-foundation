import { CONTENT_MIN_WORD_COUNT } from '../../config'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const contentRules: PageRule = (context) => {
  const violations = []

  if (context.indexable && context.page.wordCount < CONTENT_MIN_WORD_COUNT)
    violations.push(createPageViolation(context, 'SEO-CONTENT-001', 'P1', '正文信息量偏低，建议补全主体内容'))

  if (context.page.h1Count === 0)
    violations.push(createPageViolation(context, 'SEO-CONTENT-002', 'P1', '建议提供且仅提供一个 H1'))
  else if (context.page.h1Count > 1)
    violations.push(createPageViolation(context, 'SEO-CONTENT-003', 'P1', 'H1 数量应为 1，避免多个主标题'))

  return violations
}
