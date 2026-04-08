import { z } from 'zod'
import { RULE_CATEGORY_VALUES, type RuleCategory, type Severity } from '../shared/types'
import { getCrossPageRuntimeParamSchema, hasCrossPageEvaluator } from './cross-page'
import { getGateRuntimeParamSchema, hasGateEvaluator } from './gate'
import { getHostRuntimeParamSchema, hasHostEvaluator } from './host'
import { getPageRuntimeParamSchema, hasPageEvaluator } from './page'
import { splitRuntimeRules, type RuleScope, type RuntimeRule, type RuntimeRuleBuckets } from './types'

const scopeSchema = z.enum(['page', 'cross-page', 'host', 'gate'])
const categorySchema = z.enum(RULE_CATEGORY_VALUES)

const runtimeSchema = z.object({
  scope: scopeSchema,
  evaluator: z.string().trim().min(1),
  params: z.record(z.string(), z.unknown()).optional(),
})

const ruleSchema = z.object({
  id: z.string().trim().min(1),
  category: categorySchema,
  severity: z.enum(['P0', 'P1', 'P2']),
  blocking: z.boolean().optional(),
  scoring: z.object({
    seoPenalty: z.number().nonnegative().optional(),
  }).optional(),
  runtime: runtimeSchema,
})

const ruleMapSchema = z.object({
  thresholds: z.object({
    minPassRate: z.number().min(0).max(1),
    scoreBase: z.number().nonnegative(),
    severityPenalties: z.object({
      p0: z.number().nonnegative(),
      p1: z.number().nonnegative(),
      p2: z.number().nonnegative(),
    }),
  }),
  rules: z.array(ruleSchema).min(1),
})

const REQUIRED_CATEGORY_BY_SCOPE: Readonly<Partial<Record<RuleScope, RuleCategory>>> = {
  host: 'host',
  gate: 'gate',
}

const REQUIRED_SCOPE_BY_CATEGORY: Readonly<Partial<Record<RuleCategory, RuleScope>>> = Object.fromEntries(
  Object.entries(REQUIRED_CATEGORY_BY_SCOPE).map(([scope, category]) => [category, scope]),
) as Partial<Record<RuleCategory, RuleScope>>

function defaultBlocking(severity: Severity): boolean {
  return severity === 'P0'
}

function hasEvaluator(scope: RuleScope, evaluator: string): boolean {
  if (scope === 'page')
    return hasPageEvaluator(evaluator)
  if (scope === 'cross-page')
    return hasCrossPageEvaluator(evaluator)
  if (scope === 'host')
    return hasHostEvaluator(evaluator)
  return hasGateEvaluator(evaluator)
}

function getRuntimeParamSchema(scope: RuleScope, evaluator: string): z.ZodTypeAny | null {
  if (scope === 'page')
    return getPageRuntimeParamSchema(evaluator)
  if (scope === 'cross-page')
    return getCrossPageRuntimeParamSchema(evaluator)
  if (scope === 'host')
    return getHostRuntimeParamSchema(evaluator)
  return getGateRuntimeParamSchema(evaluator)
}

function validateRuntimeRules(rules: RuntimeRule[]): void {
  const seen = new Set<string>()
  const duplicateRuleIds = new Set<string>()
  const missingEvaluators: string[] = []
  const invalidParams: string[] = []
  const invalidScopeCategoryPairs: string[] = []

  for (const rule of rules) {
    if (seen.has(rule.id))
      duplicateRuleIds.add(rule.id)
    else
      seen.add(rule.id)

    if (!hasEvaluator(rule.runtime.scope, rule.runtime.evaluator)) {
      missingEvaluators.push(
        `${rule.id} -> ${rule.runtime.scope}:${rule.runtime.evaluator}`,
      )
      continue
    }

    const requiredCategory = REQUIRED_CATEGORY_BY_SCOPE[rule.runtime.scope]
    if (requiredCategory && rule.category !== requiredCategory) {
      invalidScopeCategoryPairs.push(
        `${rule.id} -> scope=${rule.runtime.scope} requires category=${requiredCategory} (got ${rule.category})`,
      )
    }

    const requiredScope = REQUIRED_SCOPE_BY_CATEGORY[rule.category]
    if (requiredScope && rule.runtime.scope !== requiredScope) {
      invalidScopeCategoryPairs.push(
        `${rule.id} -> category=${rule.category} requires scope=${requiredScope} (got ${rule.runtime.scope})`,
      )
    }

    const schema = getRuntimeParamSchema(rule.runtime.scope, rule.runtime.evaluator)
    if (!schema)
      continue

    const parsed = schema.safeParse(rule.runtime.params ?? {})
    if (!parsed.success) {
      invalidParams.push(
        `${rule.id} -> ${rule.runtime.scope}:${rule.runtime.evaluator} (${parsed.error.issues[0]?.message ?? 'invalid runtime params'})`,
      )
    }
  }

  if (duplicateRuleIds.size > 0)
    throw new Error(`[audit] duplicate rule IDs in rulemap: ${[...duplicateRuleIds].sort().join(', ')}`)

  if (missingEvaluators.length > 0)
    throw new Error(`[audit] unknown runtime evaluators in rulemap: ${missingEvaluators.sort().join(', ')}`)

  if (invalidScopeCategoryPairs.length > 0) {
    throw new Error(
      `[audit] invalid scope/category combinations in rulemap: ${invalidScopeCategoryPairs.sort().join(', ')}`,
    )
  }

  if (invalidParams.length > 0)
    throw new Error(`[audit] invalid runtime params in rulemap: ${invalidParams.sort().join(', ')}`)
}

export interface ParsedRuntimeRuleMap {
  minPassRateFromRuleMap: number
  scoreBase: number
  severityPenalties: {
    p0: number
    p1: number
    p2: number
  }
  rules: RuntimeRule[]
  buckets: RuntimeRuleBuckets
}

export function parseRuntimeRuleMap(input: unknown): ParsedRuntimeRuleMap {
  const parsed = ruleMapSchema.parse(input)
  const runtimeRules: RuntimeRule[] = parsed.rules.map(item => ({
    id: item.id,
    category: item.category,
    severity: item.severity,
    blocking: item.blocking ?? defaultBlocking(item.severity),
    scoring: item.scoring,
    runtime: item.runtime,
  }))

  validateRuntimeRules(runtimeRules)

  return {
    minPassRateFromRuleMap: parsed.thresholds.minPassRate,
    scoreBase: parsed.thresholds.scoreBase,
    severityPenalties: parsed.thresholds.severityPenalties,
    rules: runtimeRules,
    buckets: splitRuntimeRules(runtimeRules),
  }
}
