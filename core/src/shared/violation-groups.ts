import { groupBy, orderBy, sortBy } from 'lodash-es'
import { toSeverityRank } from './severity'
import type { Severity, Violation } from './types'
import { normalizeViolationUrl } from './violation'

export interface RuleViolationAggregate {
  ruleId: string
  severity: Severity
  violations: Violation[]
  count: number
}

export interface UrlViolationAggregate {
  url: string
  violations: Violation[]
}

export function groupViolationsByRule(violations: Violation[]): RuleViolationAggregate[] {
  const grouped = groupBy(violations, violation => violation.ruleId)
  return Object.entries(grouped)
    .filter(([ruleId]) => Boolean(ruleId))
    .map(([ruleId, group]) => ({
      ruleId,
      severity: group[0].severity,
      violations: group,
      count: group.length,
    }))
}

export function groupViolationsByRuleSorted(violations: Violation[]): RuleViolationAggregate[] {
  return orderBy(
    groupViolationsByRule(violations),
    [item => toSeverityRank(item.severity), item => item.count],
    ['asc', 'desc'],
  )
}

export function groupViolationsByUrl(violations: Violation[]): UrlViolationAggregate[] {
  const grouped = groupBy(violations, violation => normalizeViolationUrl(violation.url))
  return sortBy(
    Object.entries(grouped)
      .map(([url, group]) => ({ url, violations: group })),
    [item => item.url],
  )
}
