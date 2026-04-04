import { HOST_SITEMAP_MIN_COVERAGE_RATIO } from './constants'
import type { HostAuditCheck, HostRuleDefinition } from './types'

export const HOST_RULES: readonly HostRuleDefinition[] = [
  {
    ruleId: 'SEO-HOST-001',
    severity: 'P1',
    when: check => !check.robots.ok,
    message: () => 'robots.txt 不可访问',
  },
  {
    ruleId: 'SEO-HOST-002',
    severity: 'P1',
    when: check => !check.sitemap.ok,
    message: () => 'sitemap 不可访问',
  },
  {
    ruleId: 'SEO-HOST-003',
    severity: 'P0',
    when: check => check.robots.hasGlobalDisallow,
    message: () => 'robots.txt 存在全站 Disallow: /',
  },
  {
    ruleId: 'SEO-HOST-004',
    severity: 'P1',
    when: check => check.robots.blocksStatic,
    message: () => 'robots.txt 可能屏蔽静态资源',
  },
  {
    ruleId: 'SEO-HOST-005',
    severity: 'P1',
    when: check => check.sitemap.ok && !check.sitemap.isXml,
    message: () => 'sitemap 不是合法 XML',
  },
  {
    ruleId: 'SEO-HOST-006',
    severity: 'P1',
    when: check => check.sitemap.ok && check.sitemap.coverageRatio < HOST_SITEMAP_MIN_COVERAGE_RATIO,
    message: check => `sitemap 覆盖率偏低: ${(check.sitemap.coverageRatio * 100).toFixed(2)}%`,
  },
]

export function matchedHostRules(check: HostAuditCheck): HostRuleDefinition[] {
  return HOST_RULES.filter(rule => rule.when(check))
}

export function countHostWarnings(check: HostAuditCheck): number {
  return matchedHostRules(check).length
}
