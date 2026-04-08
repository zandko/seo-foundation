import { z } from 'zod'
import type { HostAuditCheck } from '../host-audit/types'
import type { RuntimeRule } from './types'
import { RATIO_SCHEMA, requiredNumberParam } from './params'

type HostEvaluator = (check: HostAuditCheck, rule: RuntimeRule) => string | null

const HOST_RUNTIME_PARAM_SCHEMAS: Readonly<Partial<Record<string, z.ZodTypeAny>>> = {
  sitemap_coverage_min: z.object({ minRatio: RATIO_SCHEMA }),
}

export const HOST_EVALUATORS: Readonly<Record<string, HostEvaluator>> = {
  robots_accessible: (check) => {
    if (check.robots.ok)
      return null
    return 'robots.txt is inaccessible'
  },
  sitemap_accessible: (check) => {
    if (check.sitemap.ok)
      return null
    return 'sitemap is inaccessible'
  },
  robots_no_global_disallow: (check) => {
    if (!check.robots.hasGlobalDisallow)
      return null
    return 'robots.txt contains site-wide Disallow: /'
  },
  robots_not_block_static: (check) => {
    if (!check.robots.blocksStatic)
      return null
    return 'robots.txt might block static resources'
  },
  sitemap_is_valid_xml: (check) => {
    if (!check.sitemap.ok || check.sitemap.isXml)
      return null
    return 'sitemap is not valid XML'
  },
  sitemap_coverage_min: (check, rule) => {
    if (!check.sitemap.ok)
      return null
    const minRatio = requiredNumberParam(rule, 'minRatio')
    if (check.sitemap.coverageRatio >= minRatio)
      return null
    return `Low sitemap coverage: ${(check.sitemap.coverageRatio * 100).toFixed(2)}%`
  },
}

export function hasHostEvaluator(evaluator: string): boolean {
  return evaluator in HOST_EVALUATORS
}

export function getHostRuntimeParamSchema(evaluator: string): z.ZodTypeAny | null {
  return HOST_RUNTIME_PARAM_SCHEMAS[evaluator] ?? null
}

export function matchHostRules(
  check: HostAuditCheck,
  hostRules: RuntimeRule[],
): Array<{ rule: RuntimeRule, message: string }> {
  const matches: Array<{ rule: RuntimeRule, message: string }> = []

  for (const rule of hostRules) {
    const evaluator = HOST_EVALUATORS[rule.runtime.evaluator]
    if (!evaluator)
      continue
    const message = evaluator(check, rule)
    if (message)
      matches.push({ rule, message })
  }

  return matches
}
