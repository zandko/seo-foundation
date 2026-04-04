import { resolveCanonicalRuleId } from './rule-meta'
import type { RuleContext } from './types'
import { normalizeRuleContext } from './utils'
import { DEFAULT_STEP_BUILDER, STEP_BUILDERS } from './steps.registry'

export function stepsByRule(ruleId: string, context: RuleContext = {}): string[] {
  const normalizedContext = normalizeRuleContext(context)
  const canonicalRuleId = resolveCanonicalRuleId(ruleId)
  const handler = STEP_BUILDERS[canonicalRuleId] || DEFAULT_STEP_BUILDER
  return handler({ ...normalizedContext, ruleId })
}
