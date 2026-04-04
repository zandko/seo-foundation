import { collectRuleStats, collectUrlGroups } from './collect'
import { DEFAULT_DIMENSION_COUNTS } from '../shared/constants'
import { buildRuleTaskDetails } from './rule-task'
import type { ActionPlanContext, ActionPlanInput } from './types'

export function buildActionPlanContext(input: ActionPlanInput): ActionPlanContext {
  const pagesByUrl = new Map(
    input.pages.map(page => [page.url, page]),
  )
  const ruleStats = collectRuleStats(input.report.violations)
  const ruleTasks = ruleStats.map(stat => buildRuleTaskDetails(pagesByUrl, stat))

  return {
    input,
    pagesByUrl,
    ruleStats,
    ruleTasks,
    dimensionSummary: input.report.dimensionSummary || {
      byDimension: { ...DEFAULT_DIMENSION_COUNTS },
      topRules: [],
    },
    urlGroups: collectUrlGroups(input.report.violations),
  }
}
