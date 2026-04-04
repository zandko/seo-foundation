import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const renderRules: PageRule = (context) => {
  if (context.page.renderMode?.toLowerCase() === 'csr-only')
    return [createPageViolation(context, 'SEO-RENDER-001', 'P0', 'SEO 关键标签不能仅 CSR 注入')]
  return []
}
