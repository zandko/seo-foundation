import type { AiRemediationResult } from '../ai-remediation'
import type { CheckPageRecord, DimensionSummary, RuleStat, SeoReport, Violation } from '../shared/types'
import type { RuleTaskDetails } from './rule-task'

export interface ActionPlanInput {
  report: SeoReport
  pages: CheckPageRecord[]
  aiRemediation: AiRemediationResult | null
  showAiGuide: boolean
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
  ruleTasks: RuleTaskDetails[]
  dimensionSummary: DimensionSummary
  urlGroups: UrlViolationGroup[]
}
