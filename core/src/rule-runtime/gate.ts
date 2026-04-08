import { z } from 'zod'
import type { RuntimeRule } from './types'
import { RATIO_SCHEMA, requiredNumberParam } from './params'

export interface GateRuntimeState {
  p0Count: number
  p1Count: number
  p2Count: number
  blockingCount: number
  passRate: number
  minPassRateOverride?: number
}

type GateEvaluator = (state: GateRuntimeState, rule: RuntimeRule) => boolean

const GATE_RUNTIME_PARAM_SCHEMAS: Readonly<Partial<Record<string, z.ZodTypeAny>>> = {
  gate_pass_rate_min: z.object({ minPassRate: RATIO_SCHEMA }),
}

const GATE_EVALUATORS: Readonly<Record<string, GateEvaluator>> = {
  gate_zero_p0: (state) => {
    return state.p0Count === 0
  },
  gate_pass_rate_min: (state, rule) => {
    const configuredMinPassRate = requiredNumberParam(rule, 'minPassRate')
    const effectiveMinPassRate = state.minPassRateOverride ?? configuredMinPassRate
    return state.passRate >= effectiveMinPassRate
  },
}

export function hasGateEvaluator(evaluator: string): boolean {
  return evaluator in GATE_EVALUATORS
}

export function getGateRuntimeParamSchema(evaluator: string): z.ZodTypeAny | null {
  return GATE_RUNTIME_PARAM_SCHEMAS[evaluator] ?? null
}

export function evaluateGateRuntimeRules(state: GateRuntimeState, gateRules: RuntimeRule[]): boolean {
  if (gateRules.length === 0)
    return true

  for (const rule of gateRules) {
    const evaluator = GATE_EVALUATORS[rule.runtime.evaluator]
    if (!evaluator)
      continue
    if (!evaluator(state, rule))
      return false
  }

  return true
}
