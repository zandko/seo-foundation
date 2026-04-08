import { createBulletList, createHeading, renderMarkdown } from '../shared/markdown'
import type { HostAuditResult } from './types'
import type { Content } from 'mdast'

export function renderHostAuditMarkdown(hostAudit: HostAuditResult): string {
  const checks = hostAudit.checks
  if (checks.length === 0)
    return ''

  const nodes: Content[] = [createHeading(2, 'Site Basic Audit')]

  for (const item of checks) {
    nodes.push(createHeading(3, item.origin))
    nodes.push(createBulletList([
      `robots: ${item.robots.ok ? `OK (${item.robots.status})` : `FAIL (${item.robots.error || item.robots.status})`}`,
      `sitemap: ${item.sitemap.ok ? `OK (${item.sitemap.status})` : `FAIL (${item.sitemap.error || item.sitemap.status})`}`,
      `robotsDisallowAll: ${item.robots.hasGlobalDisallow ? 'yes' : 'no'}`,
      `robotsBlocksStatic: ${item.robots.blocksStatic ? 'yes' : 'no'}`,
      `sitemapXml: ${item.sitemap.isXml ? 'yes' : 'no'}`,
      `sitemapCoverage: ${(item.sitemap.coverageRatio * 100).toFixed(2)}%`,
    ]))
  }

  return renderMarkdown(nodes)
}
