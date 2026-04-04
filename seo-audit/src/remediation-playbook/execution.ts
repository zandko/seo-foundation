import { resolveRuleFamily } from './rule-profile'
import { FILE_HINTS_BY_FAMILY, VERIFY_COMMANDS_BY_FAMILY } from './execution.registry'

export function fileHintsByRule(ruleId: string): readonly string[] {
  const family = resolveRuleFamily(ruleId)
  return FILE_HINTS_BY_FAMILY[family]
}

export function verifyCommandsByRule(ruleId: string): readonly string[] {
  const family = resolveRuleFamily(ruleId)
  return VERIFY_COMMANDS_BY_FAMILY[family]
}
