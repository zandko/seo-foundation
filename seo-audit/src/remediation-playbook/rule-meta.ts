import type { RuleFamily, SnippetProfile } from './taxonomy'

interface RuleMeta {
  aliasOf?: string
  goal?: string
  family?: RuleFamily
  snippetProfile?: SnippetProfile
}

const DEFAULT_RULE_GOAL = '按规则口径修复统一 SEO 输出逻辑。'

const RULE_META_REGISTRY: Readonly<Record<string, RuleMeta>> = {
  'SEO-CONTRACT-001': { goal: '为每个页面输出非空 title。', snippetProfile: 'contractMeta' },
  'SEO-CONTRACT-002': { goal: '为每个页面输出 canonical。', family: 'canonical', snippetProfile: 'canonical' },
  'SEO-CONTRACT-003': { goal: '为索引页输出 description。', snippetProfile: 'contractMeta' },
  'SEO-CONTRACT-004': { family: 'index', snippetProfile: 'index' },
  'SEO-INDEX-003': { goal: '索引页移除 noindex。' },
  'SEO-CANONICAL-003': { goal: 'canonical 与最终 URL 归一后一致。' },
  'SEO-SCHEMA-002': { goal: '每条 schema 均包含 @context 与 @type。' },
  'SEO-SCHEMA-005': { goal: 'schema 类型与 pageType 对齐。' },
  'SEO-SCHEMA-009': { goal: 'JSON-LD 与 microdata 类型保持一致。' },
  'SEO-SOCIAL-001': { goal: '补齐 og:title 与 og:description。' },
  'SEO-SOCIAL-002': { goal: '补齐 twitter:card。' },
  'SEO-CONTENT-001': { goal: '正文字数达到最低阈值。' },
  'SEO-CONTENT-002': { goal: '页面仅保留一个主 H1。' },
  'SEO-CONTENT-005': { goal: 'description 在检查集内唯一。' },
  'SEO-MEDIA-001': { goal: '图片 alt 缺失比例不超过阈值。' },
  'SEO-MEDIA-002': { goal: '图片尺寸缺失比例不超过阈值。', aliasOf: 'SEO-CWV-003' },
  'SEO-I18N-003': { goal: 'hreflang 集合包含 self。' },
  'SEO-CWV-001': { goal: '响应耗时控制在阈值内。' },
  'SEO-CWV-002': { goal: 'head 不输出阻塞脚本。' },
  'SEO-CWV-003': { goal: '图片输出尺寸或占位比。', family: 'media', snippetProfile: 'image' },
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
