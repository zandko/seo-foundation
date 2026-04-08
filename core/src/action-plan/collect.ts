import { orderBy } from 'lodash-es'
import { toSeverityRank } from '../shared/severity'
import { groupViolationsByRule, groupViolationsByRuleSorted, groupViolationsByUrl } from '../shared/violation-groups'
import type { RuleStat, Violation } from '../shared/types'
import { normalizeViolationUrl } from '../shared/violation'
import type { RuleViolationGroup, UrlViolationGroup } from './types'

export function collectRuleStats(violations: Violation[]): RuleStat[] {
  return groupViolationsByRuleSorted(violations).map(group => ({
    ruleId: group.ruleId,
    severity: group.severity,
    count: group.count,
    urls: new Set(group.violations.map(item => normalizeViolationUrl(item.url))),
    sample: group.violations[0],
  }))
}

export function collectUrlGroups(violations: Violation[]): UrlViolationGroup[] {
  return groupViolationsByUrl(violations)
}

export function collectRuleViolationGroups(violations: Violation[]): RuleViolationGroup[] {
  const groups = groupViolationsByRule(violations).map(group => ({
    ruleId: group.ruleId,
    violations: group.violations,
  }))

  return orderBy(
    groups,
    [item => toSeverityRank(item.violations[0].severity), item => item.ruleId],
    ['asc', 'asc'],
  )
}
