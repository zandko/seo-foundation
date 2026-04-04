import type { CheckPageRecord } from '../shared/types'

export interface RuleContext {
  url?: string
  page?: Partial<CheckPageRecord>
  message?: string
}

export interface TodoInput {
  ruleId: string
  url: string
  page?: Partial<CheckPageRecord>
  message: string
}

export interface NormalizedRuleContext {
  url: string
  page: Partial<CheckPageRecord>
  message: string
}

export interface NormalizedTodoInput extends NormalizedRuleContext {
  ruleId: string
}
