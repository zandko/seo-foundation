import type { CheckPageRecord, DimensionSummary, RuleStat, SeoReport, Violation } from '../shared/types'
import type { SeoRemediation } from '../remediation-playbook'

export interface ActionPlanInput {
  report: SeoReport
  pages: CheckPageRecord[]
  aiRemediation?: any // Keep for future AI scenarios
}

export interface UrlViolationGroup {
  url: string
  violations: Violation[]
}

export interface RuleViolationGroup {
  ruleId: string
  violations: Violation[]
}

export interface ActionPlanContext {
  input: ActionPlanInput
  pagesByUrl: Map<string, CheckPageRecord>
  ruleStats: RuleStat[]
  dimensionSummary: DimensionSummary
  urlGroups: UrlViolationGroup[]
  /**
   * Detailed remediation info for rules present in this report.
   */
  remediations: Map<string, SeoRemediation>
}
