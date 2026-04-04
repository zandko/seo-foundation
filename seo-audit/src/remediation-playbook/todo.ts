import { resolveCanonicalRuleId } from './rule-meta'
import type { TodoInput } from './types'
import { normalizeTodoInput } from './utils'
import { DEFAULT_TODO_LINE_BUILDER, TODO_LINE_BUILDERS } from './todo.registry'

export function todoLineByRule({ ruleId, url, page, message }: TodoInput): string {
  const normalizedInput = normalizeTodoInput({ ruleId, url, page, message })
  const canonicalRuleId = resolveCanonicalRuleId(ruleId)
  const handler = TODO_LINE_BUILDERS[canonicalRuleId] || DEFAULT_TODO_LINE_BUILDER
  return handler(normalizedInput)
}
