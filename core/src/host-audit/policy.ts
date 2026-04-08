import { HOST_SITEMAP_MIN_COVERAGE_RATIO } from './constants'
import type { HostAuditCheck, HostRuleDefinition } from './types'

export const HOST_RULES: readonly HostRuleDefinition[] = [
  {
    ruleId: 'SEO-HOST-001',
    severity: 'P1',
    when: check => !check.robots.ok,
    message: () => 'robots.txt is inaccessible',
  },
  {
    ruleId: 'SEO-HOST-002',
    severity: 'P1',
    when: check => !check.sitemap.ok,
    message: () => 'sitemap is inaccessible',
  },
  {
    ruleId: 'SEO-HOST-003',
    severity: 'P0',
    when: check => check.robots.hasGlobalDisallow,
    message: () => 'robots.txt contains site-wide Disallow: /',
  },
  {
    ruleId: 'SEO-HOST-004',
    severity: 'P1',
    when: check => check.robots.blocksStatic,
    message: () => 'robots.txt might block static resources',
  },
  {
    ruleId: 'SEO-HOST-005',
    severity: 'P1',
    when: check => check.sitemap.ok && !check.sitemap.isXml,
    message: () => 'sitemap is not valid XML',
  },
  {
    ruleId: 'SEO-HOST-006',
    severity: 'P1',
    when: check => check.sitemap.ok && check.sitemap.coverageRatio < HOST_SITEMAP_MIN_COVERAGE_RATIO,
    message: check => `Low sitemap coverage: ${(check.sitemap.coverageRatio * 100).toFixed(2)}%`,
  },
]

export function matchedHostRules(check: HostAuditCheck): HostRuleDefinition[] {
  return HOST_RULES.filter(rule => rule.when(check))
}

export function countHostWarnings(check: HostAuditCheck): number {
  return matchedHostRules(check).length
}
