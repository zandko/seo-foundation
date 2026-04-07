import { collectRuleStats, collectRuleViolationGroups, collectUrlGroups } from './collect'
import { DEFAULT_DIMENSION_COUNTS } from '../shared/constants'
import { getRemediation } from '../remediation-playbook'
import type { ActionPlanContext, ActionPlanInput } from './types'

export function buildActionPlanContext(input: ActionPlanInput): ActionPlanContext {
  const ruleStats = collectRuleStats(input.report.violations)
  
  // Collect remediation details only for rules present in the current violations
  const remediations = new Map()
  for (const stat of ruleStats) {
    const detail = getRemediation(stat.ruleId)
    if (detail) {
      remediations.set(stat.ruleId, detail)
    }
  }

  return {
    input,
    pagesByUrl: new Map(input.pages.map(page => [page.url, page])),
    ruleStats,
    dimensionSummary: input.report.dimensionSummary || {
      byDimension: { ...DEFAULT_DIMENSION_COUNTS },
      topRules: [],
    },
    urlGroups: collectUrlGroups(input.report.violations),
    ruleGroups: collectRuleViolationGroups(input.report.violations),
    remediations,
  }
}
