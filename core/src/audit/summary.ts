import { countBy, orderBy } from 'lodash-es'
import { DEFAULT_DIMENSION_COUNTS } from '../shared/constants'
import type { DimensionSummary, Violation } from '../shared/types'

export function summarizeViolationDimensions(violations: Violation[]): DimensionSummary {
  const countedDimensions = countBy(violations, item => item.dimension)
  const byDimension = {
    ...DEFAULT_DIMENSION_COUNTS,
    ...countedDimensions,
  }

  const byRule = countBy(violations, item => item.ruleId)

  const topRules = orderBy(
    Object.entries(byRule).map(([ruleId, count]) => ({ ruleId, count })),
    [item => item.count],
    ['desc'],
  )
    .slice(0, 10)

  return { byDimension, topRules }
}
