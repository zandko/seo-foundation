import { resolveRuleFamily } from './rule-profile'
import type { RuleFamily } from './taxonomy'

const MODULE_BY_RULE_FAMILY: Readonly<Record<RuleFamily, string>> = {
  schema: 'Unified schema constructor (SEO helper/composable)',
  canonical: 'Unified canonical generator + Head output entry point',
  social: 'Unified social meta generator',
  content: 'Page template main content area + SEO metadata builder',
  media: 'Image component encapsulation layer (Image/Card/Banner)',
  i18n: 'Multilingual link generator (canonical/hreflang same source)',
  index: 'Unified robots and response header strategy',
  cwv: 'Rendering performance baseline (First-screen scripts and caching layer)',
  default: 'Unified SEO entry point (helper/composable/generateMetadata)',
}

export function moduleByRule(ruleId: string): string {
  const family = resolveRuleFamily(ruleId)
  return MODULE_BY_RULE_FAMILY[family]
}
