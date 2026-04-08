import { compact, flatMap } from 'lodash-es'
import { evaluateGateRuntimeRules } from '../rule-runtime/gate'
import type { RuntimeRule } from '../rule-runtime/types'
import { buildScoreSummary, counter, type SeverityPenalties } from '../rule-runtime/score'
import type { CheckPageRecord, SeoReport, Violation } from '../shared/types'
import type { HostAuditResult } from './types'

interface ApplyHostRulesOptions {
  hostRules?: RuntimeRule[]
  gateRules?: RuntimeRule[]
  pages?: CheckPageRecord[]
  runtimeRules?: RuntimeRule[]
  minPassRateOverride?: number
  scoreBase: number
  severityPenalties: SeverityPenalties
}

function normalizeHostOrigin(origin: string): string {
  return origin.trim() === '' ? '(host)' : origin
}

function createHostViolation(
  rule: RuntimeRule,
  message: string,
  origin: string,
): Violation {
  return {
    ruleId: rule.id,
    dimension: rule.category,
    severity: rule.severity,
    blocking: rule.blocking,
    url: normalizeHostOrigin(origin),
    pageType: 'site',
    message,
  }
}

export function applyHostRules(
  report: SeoReport,
  hostAudit: HostAuditResult,
  options: ApplyHostRulesOptions,
): SeoReport {
  const {
    hostRules = [],
    gateRules = [],
    pages = [],
    runtimeRules = [],
    minPassRateOverride,
    scoreBase,
    severityPenalties,
  } = options

  if (hostRules.length === 0)
    return report

  const hostRuleById = new Map(hostRules.map(rule => [rule.id, rule]))
  const checks = hostAudit.checks
  const extra = flatMap(checks, (check) => {
    return compact(check.warnings.map((warning) => {
      const rule = hostRuleById.get(warning.ruleId)
      if (!rule)
        return null
      return createHostViolation(rule, warning.message, check.origin)
    }))
  })

  if (extra.length === 0)
    return report

  const mergedViolations = [...report.violations, ...extra]
  const counts = counter(mergedViolations)
  const passedGate = evaluateGateRuntimeRules({
    p0Count: counts.p0,
    p1Count: counts.p1,
    p2Count: counts.p2,
    blockingCount: counts.blocking,
    passRate: report.passRate,
    minPassRateOverride,
  }, gateRules)
  const scores = pages.length > 0
    ? buildScoreSummary(pages, mergedViolations, runtimeRules, scoreBase, severityPenalties)
    : report.scores

  return {
    ...report,
    violations: mergedViolations,
    p0Count: counts.p0,
    p1Count: counts.p1,
    p2Count: counts.p2,
    blockingCount: counts.blocking,
    passedGate,
    scores,
  }
}
