import { countBy, orderBy } from 'lodash-es'
import { DEFAULT_DIMENSION_COUNTS, DIMENSION_RULE_MARKERS } from '../shared/constants'
import type { DimensionKey, DimensionSummary, Violation } from '../shared/types'

function dimensionFromRuleId(ruleId: string): DimensionKey {
  const matched = DIMENSION_RULE_MARKERS.find(([, marker]) => ruleId.includes(marker))
  if (matched)
    return matched[0]
  return 'other'
}

export function summarizeViolationDimensions(violations: Violation[]): DimensionSummary {
  const countedDimensions = countBy(violations, item => dimensionFromRuleId(item.ruleId))
  const byDimension: Record<DimensionKey, number> = {
    ...DEFAULT_DIMENSION_COUNTS,
    ...countedDimensions as Partial<Record<DimensionKey, number>>,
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
