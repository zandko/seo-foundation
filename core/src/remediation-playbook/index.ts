import { canonicalRemediations } from './rules/canonical'
import { contractRemediations } from './rules/contract'
import { indexabilityRemediations } from './rules/indexability'
import { schemaRemediations } from './rules/schema'
import { contentRemediations } from './rules/content'
import { performanceRemediations } from './rules/performance'
import { renderRemediations } from './rules/render'
import { socialRemediations } from './rules/social'
import { mediaRemediations } from './rules/media'
import { i18nRemediations } from './rules/i18n'
import { siteBasicsRemediations } from './rules/site-basics'
import { gateRemediations } from './rules/gate'
import type { SeoRemediation } from './types'

const ALL_REMEDIATIONS: SeoRemediation[] = [
  ...contractRemediations,
  ...canonicalRemediations,
  ...indexabilityRemediations,
  ...schemaRemediations,
  ...contentRemediations,
  ...performanceRemediations,
  ...renderRemediations,
  ...socialRemediations,
  ...mediaRemediations,
  ...i18nRemediations,
  ...siteBasicsRemediations,
  ...gateRemediations,
]

const REMEDIATION_MAP = new Map<string, SeoRemediation>(
  ALL_REMEDIATIONS.map(r => [r.ruleId, r]),
)

/**
 * Get pure SEO remediation suggestions for a specific rule.
 * Frame-agnostic and focused on the semantic and technical requirements.
 */
export function getRemediation(ruleId: string): SeoRemediation | undefined {
  return REMEDIATION_MAP.get(ruleId)
}

export * from './types'
