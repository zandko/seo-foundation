import type { NormalizedRuleContext } from './types'

export type StepRuntimeContext = NormalizedRuleContext & { ruleId: string }
export type StepBuilder = (input: StepRuntimeContext) => string[]
