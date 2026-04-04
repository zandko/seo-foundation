import type { RuleContext } from './types'
import { CMD_AUDIT_URLS_GATE } from './commands'

export function acceptanceByRule(ruleId: string, context: RuleContext = {}): string[] {
  const url = context.url || ''
  return [
    `The violation count for this rule in the audit results reaches zero: ${ruleId}`,
    url ? `Page verification passed: ${url}` : 'Sample page verification passed',
    `Executing \`${CMD_AUDIT_URLS_GATE}\` returns PASS`,
  ]
}
