import { CONTENT_MIN_WORD_COUNT } from '../../config'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const contentRules: PageRule = (context) => {
  const violations = []

  if (context.indexable && context.page.wordCount < CONTENT_MIN_WORD_COUNT)
    violations.push(createPageViolation(context, 'SEO-CONTENT-001', 'P1', 'Low information volume in main content; recommended to supplement body content'))

  if (context.page.h1Count === 0)
    violations.push(createPageViolation(context, 'SEO-CONTENT-002', 'P1', 'Recommended to provide exactly one H1'))
  else if (context.page.h1Count > 1)
    violations.push(createPageViolation(context, 'SEO-CONTENT-003', 'P1', 'H1 count should be 1; avoid multiple primary headings'))

  return violations
}
