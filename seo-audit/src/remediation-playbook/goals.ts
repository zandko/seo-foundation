import { resolveRuleGoal } from './rule-meta'

export function goalByRule(ruleId: string): string {
  return resolveRuleGoal(ruleId)
}
