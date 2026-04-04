import { getPageSchemaTypes } from '../shared/page-types'
import { truncate } from 'lodash-es'
import { asArray } from '../shared/guards'
import { schemaTypeList as collectSchemaTypeList } from '../shared/schema'
import type { NormalizedRuleContext, NormalizedTodoInput, RuleContext, TodoInput } from './types'
import type { CheckPageRecord } from '../shared/types'

export function shortText(value: unknown, maxLength = 120): string {
  const text = String(value || '').trim()
  if (!text)
    return '(empty)'
  return truncate(text, { length: maxLength, omission: '...' })
}

export function schemaTypeList(page?: Partial<CheckPageRecord>): string[] {
  const jsonldTypes = asArray(page?.jsonldTypes)
  const microdataTypes = asArray(page?.microdataTypes)
  return collectSchemaTypeList([...jsonldTypes, ...microdataTypes])
}

export function schemaTypesFor(pageType: string): readonly string[] {
  return getPageSchemaTypes(pageType)
}

export function normalizeRuleContext(context: RuleContext = {}): NormalizedRuleContext {
  return {
    url: context.url || '',
    page: context.page || {},
    message: context.message || '',
  }
}

export function normalizeTodoInput(input: TodoInput): NormalizedTodoInput {
  return {
    ruleId: input.ruleId,
    url: input.url || '',
    page: input.page || {},
    message: input.message || '',
  }
}
