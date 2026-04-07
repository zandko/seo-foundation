import { collectRuleStats, collectUrlGroups } from './collect'
import { DEFAULT_DIMENSION_COUNTS } from '../shared/constants'
import type { ActionPlanContext, ActionPlanInput } from './types'

export function buildActionPlanContext(input: ActionPlanInput): ActionPlanContext {
  const ruleStats = collectRuleStats(input.report.violations)

  return {
    input,
    pagesByUrl: new Map(input.pages.map(page => [page.url, page])),
    ruleStats,
    dimensionSummary: input.report.dimensionSummary || {
      byDimension: { ...DEFAULT_DIMENSION_COUNTS },
      topRules: [],
    },
    urlGroups: collectUrlGroups(input.report.violations),
  }
}
