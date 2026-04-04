import {
  MEDIA_IMAGE_ALT_MISSING_RATIO_THRESHOLD,
  MEDIA_IMAGE_DIMENSION_MISSING_RATIO_THRESHOLD,
} from '../../config'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const mediaRules: PageRule = (context) => {
  if (context.page.imageCount === 0)
    return []

  const violations = []
  const imageCount = context.page.imageCount
  const missingAltRatio = context.page.imageMissingAltCount / imageCount
  const missingDimensionRatio = context.page.imageMissingDimensionsCount / imageCount

  if (missingAltRatio > MEDIA_IMAGE_ALT_MISSING_RATIO_THRESHOLD)
    violations.push(createPageViolation(context, 'SEO-MEDIA-001', 'P1', 'High ratio of missing image alt tags'))
  if (missingDimensionRatio > MEDIA_IMAGE_DIMENSION_MISSING_RATIO_THRESHOLD)
    violations.push(createPageViolation(context, 'SEO-MEDIA-002', 'P1', 'High ratio of missing image dimensions'))

  return violations
}
