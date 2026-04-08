import type { CheckPageRecord, RuleCategory, Severity, Violation } from '../shared/types'
import type { HostAuditCheck } from '../host-audit/types'
import type { CrossPageRuleContext, PageRuleContext } from './context'
import { normalizeViolationPageType, normalizeViolationUrl } from '../shared/violation'

export type RuleScope = 'page' | 'cross-page' | 'host' | 'gate'

export interface RuleRuntimeConfig {
  scope: RuleScope
  evaluator: string
  params?: Record<string, unknown>
}

export interface RuleScoringConfig {
  seoPenalty?: number
}

export interface RuntimeRule {
  id: string
  category: RuleCategory
  severity: Severity
  blocking: boolean
  runtime: RuleRuntimeConfig
  scoring?: RuleScoringConfig
}

export interface ViolationDraft {
  page: Partial<CheckPageRecord> & { url?: string, pageType?: string }
  message: string
}

export type PageRuntimeEvaluator = (context: PageRuleContext, rule: RuntimeRule) => ViolationDraft[]
export type CrossPageRuntimeEvaluator = (context: CrossPageRuleContext, rule: RuntimeRule) => ViolationDraft[]
export type HostRuntimeEvaluator = (check: HostAuditCheck, rule: RuntimeRule) => string | null

export interface RuntimeRuleBuckets {
  pageRules: RuntimeRule[]
  crossPageRules: RuntimeRule[]
  hostRules: RuntimeRule[]
  gateRules: RuntimeRule[]
}

export function toViolation(rule: RuntimeRule, draft: ViolationDraft): Violation {
  return {
    ruleId: rule.id,
    dimension: rule.category,
    severity: rule.severity,
    blocking: rule.blocking,
    url: normalizeViolationUrl(draft.page.url),
    pageType: normalizeViolationPageType(draft.page.pageType),
    message: draft.message,
  }
}

export function splitRuntimeRules(rules: RuntimeRule[]): RuntimeRuleBuckets {
  const buckets: RuntimeRuleBuckets = {
    pageRules: [],
    crossPageRules: [],
    hostRules: [],
    gateRules: [],
  }

  for (const rule of rules) {
    if (rule.runtime.scope === 'page')
      buckets.pageRules.push(rule)
    else if (rule.runtime.scope === 'cross-page')
      buckets.crossPageRules.push(rule)
    else if (rule.runtime.scope === 'host')
      buckets.hostRules.push(rule)
    else if (rule.runtime.scope === 'gate')
      buckets.gateRules.push(rule)
  }

  return buckets
}
