import type { CheckPageRecord, DimensionSummary, RuleStat, SeoReport, Violation } from '../shared/types'
import type { SeoRemediation } from '../remediation-playbook'
import type { AiRemediationResult } from '../ai-remediation'

export interface ActionPlanInput {
  report: SeoReport
  pages: CheckPageRecord[]
  aiRemediation: AiRemediationResult | null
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
  ruleGroups: RuleViolationGroup[]
  /**
   * Detailed remediation info for rules present in this report.
   */
  remediations: Map<string, SeoRemediation>
}
