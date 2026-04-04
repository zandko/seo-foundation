import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const normalizeRules: PageRule = (context) => {
  if (context.indexable && context.finalProtocol && context.finalProtocol !== 'https:')
    return [createPageViolation(context, 'SEO-NORMALIZE-001', 'P1', '索引页建议统一使用 https')]
  return []
}
