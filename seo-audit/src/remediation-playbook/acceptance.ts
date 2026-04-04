import type { RuleContext } from './types'
import { CMD_AUDIT_URLS_GATE } from './commands'

export function acceptanceByRule(ruleId: string, context: RuleContext = {}): string[] {
  const url = context.url || ''
  return [
    `该规则在审计结果中计数归零: ${ruleId}`,
    url ? `页面复验通过: ${url}` : '抽样页面复验通过',
    `执行 \`${CMD_AUDIT_URLS_GATE}\` 返回 PASS`,
  ]
}
