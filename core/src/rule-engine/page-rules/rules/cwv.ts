import {
  CWV_IMAGE_DIMENSION_MISSING_RATIO_THRESHOLD,
  CWV_RESPONSE_TIME_THRESHOLD_MS,
} from '../../config'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const cwvRules: PageRule = (context) => {
  const violations = []

  if (context.page.responseTimeMs > CWV_RESPONSE_TIME_THRESHOLD_MS)
    violations.push(createPageViolation(context, 'SEO-CWV-001', 'P1', `High response time (Proxy LCP risk): ${context.page.responseTimeMs}ms`))

  if (context.page.headBlockingScriptCount > 0)
    violations.push(createPageViolation(context, 'SEO-CWV-002', 'P1', `Blocking scripts found in head: ${context.page.headBlockingScriptCount}`))

  if (context.page.imageCount > 0) {
    const missingDimensionRatio = context.page.imageMissingDimensionsCount / context.page.imageCount
    if (missingDimensionRatio > CWV_IMAGE_DIMENSION_MISSING_RATIO_THRESHOLD)
      violations.push(createPageViolation(context, 'SEO-CWV-003', 'P1', 'High ratio of missing image dimensions (Proxy CLS risk)'))
  }

  return violations
}
