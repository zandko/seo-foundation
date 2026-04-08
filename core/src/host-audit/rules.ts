import { flatMap } from 'lodash-es'
import type { SeoReport, Violation } from '../shared/types'
import type { HostAuditResult } from './types'
import { matchedHostRules } from './policy'

function createHostViolation(ruleId: string, severity: 'P0' | 'P1', message: string, origin: string): Violation {
  return {
    ruleId,
    severity,
    blocking: severity === 'P0',
    url: origin || '(host)',
    pageType: 'site',
    message,
  }
}

export function applyHostRules(report: SeoReport, hostAudit: HostAuditResult): SeoReport {
  const checks = hostAudit.checks
  const extra = flatMap(checks, (check) => {
    return matchedHostRules(check)
      .map(rule => createHostViolation(rule.ruleId, rule.severity, rule.message(check), check.origin))
  })

  if (extra.length === 0)
    return report

  const mergedViolations = [...report.violations, ...extra]
  const p0Count = mergedViolations.filter(item => item.severity === 'P0').length
  const p1Count = mergedViolations.filter(item => item.severity === 'P1').length
  const blockingCount = p0Count
  const passedGate = blockingCount === 0 && report.passRate >= report.minPassRate

  return {
    ...report,
    violations: mergedViolations,
    p0Count,
    p1Count,
    blockingCount,
    passedGate,
  }
}
