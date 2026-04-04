import type { RuleFamily, SnippetProfile } from './taxonomy'

interface RuleMeta {
  aliasOf?: string
  goal?: string
  family?: RuleFamily
  snippetProfile?: SnippetProfile
}

const DEFAULT_RULE_GOAL = 'Fix unified SEO output logic according to the rule standard.'

const RULE_META_REGISTRY: Readonly<Record<string, RuleMeta>> = {
  'SEO-CONTRACT-001': { goal: 'Output a non-empty title for every page.', snippetProfile: 'contractMeta' },
  'SEO-CONTRACT-002': { goal: 'Output a canonical URL for every page.', family: 'canonical', snippetProfile: 'canonical' },
  'SEO-CONTRACT-003': { goal: 'Output a description for indexable pages.', snippetProfile: 'contractMeta' },
  'SEO-CONTRACT-004': { family: 'index', snippetProfile: 'index' },
  'SEO-INDEX-003': { goal: 'Remove noindex from indexable pages.' },
  'SEO-CANONICAL-003': { goal: 'Ensure canonical matches the final URL after normalization.' },
  'SEO-SCHEMA-002': { goal: 'Ensure every schema contains @context and @type.' },
  'SEO-SCHEMA-005': { goal: 'Align schema type with pageType.' },
  'SEO-SCHEMA-009': { goal: 'Ensure JSON-LD and microdata types are consistent.' },
  'SEO-SOCIAL-001': { goal: 'Supplement missing og:title and og:description.' },
  'SEO-SOCIAL-002': { goal: 'Supplement missing twitter:card.' },
  'SEO-CONTENT-001': { goal: 'Meet the minimum word count threshold for body content.' },
  'SEO-CONTENT-002': { goal: 'Retain exactly one primary H1 per page.' },
  'SEO-CONTENT-005': { goal: 'Ensure description is unique within the check set.' },
  'SEO-MEDIA-001': { goal: 'Keep missing image alt ratio below the threshold.' },
  'SEO-MEDIA-002': { goal: 'Keep missing image dimension ratio below the threshold.', aliasOf: 'SEO-CWV-003' },
  'SEO-I18N-003': { goal: 'Ensure hreflang set includes a self-reference.' },
  'SEO-CWV-001': { goal: 'Keep response time within the threshold.' },
  'SEO-CWV-002': { goal: 'Do not output blocking scripts in the head.' },
  'SEO-CWV-003': { goal: 'Output image dimensions or placeholder aspect ratios.', family: 'media', snippetProfile: 'image' },
}

function normalizeRuleId(ruleId: string): string {
  return ruleId.trim().toUpperCase()
}

function directMeta(ruleId: string): RuleMeta {
  return RULE_META_REGISTRY[normalizeRuleId(ruleId)] || {}
}

export function resolveCanonicalRuleId(ruleId: string): string {
  const visited = new Set<string>()
  let current = normalizeRuleId(ruleId)

  while (true) {
    if (visited.has(current))
      return current
    visited.add(current)

    const next = directMeta(current).aliasOf
    if (!next)
      return current
    current = normalizeRuleId(next)
  }
}

export function resolveRuleFamilyOverride(ruleId: string): RuleFamily | undefined {
  const normalized = normalizeRuleId(ruleId)
  const canonical = resolveCanonicalRuleId(normalized)
  return directMeta(normalized).family || directMeta(canonical).family
}

export function resolveSnippetProfileOverride(ruleId: string): SnippetProfile | undefined {
  const normalized = normalizeRuleId(ruleId)
  const canonical = resolveCanonicalRuleId(normalized)
  return directMeta(normalized).snippetProfile || directMeta(canonical).snippetProfile
}

export function resolveRuleGoal(ruleId: string): string {
  const normalized = normalizeRuleId(ruleId)
  const canonical = resolveCanonicalRuleId(normalized)
  return directMeta(normalized).goal || directMeta(canonical).goal || DEFAULT_RULE_GOAL
}
