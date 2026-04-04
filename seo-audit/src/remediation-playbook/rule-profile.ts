import { resolveCanonicalRuleId, resolveRuleFamilyOverride, resolveSnippetProfileOverride } from './rule-meta'
import type { RuleFamily, SnippetProfile } from './taxonomy'

const RULE_FAMILY_KEYWORDS: ReadonlyArray<{
  family: Exclude<RuleFamily, 'default'>
  keyword: string
}> = [
  { family: 'schema', keyword: 'SCHEMA' },
  { family: 'canonical', keyword: 'CANONICAL' },
  { family: 'social', keyword: 'SOCIAL' },
  { family: 'content', keyword: 'CONTENT' },
  { family: 'media', keyword: 'MEDIA' },
  { family: 'i18n', keyword: 'I18N' },
  { family: 'index', keyword: 'INDEX' },
  { family: 'cwv', keyword: 'CWV' },
]

const SNIPPET_BY_FAMILY: Readonly<Record<RuleFamily, SnippetProfile>> = {
  schema: 'schema',
  canonical: 'canonical',
  social: 'social',
  content: 'content',
  media: 'image',
  i18n: 'hreflang',
  index: 'index',
  cwv: 'cwv',
  default: 'canonical',
}

export function resolveRuleFamily(ruleId: string): RuleFamily {
  const canonicalRuleId = resolveCanonicalRuleId(ruleId)
  const override = resolveRuleFamilyOverride(canonicalRuleId)
  if (override)
    return override

  for (const entry of RULE_FAMILY_KEYWORDS) {
    if (canonicalRuleId.includes(entry.keyword))
      return entry.family
  }
  return 'default'
}

export function resolveSnippetProfile(ruleId: string): SnippetProfile {
  const canonicalRuleId = resolveCanonicalRuleId(ruleId)
  const override = resolveSnippetProfileOverride(canonicalRuleId)
  if (override)
    return override

  const family = resolveRuleFamily(canonicalRuleId)
  return SNIPPET_BY_FAMILY[family]
}
