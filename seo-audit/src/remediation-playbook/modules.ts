import { resolveRuleFamily } from './rule-profile'
import type { RuleFamily } from './taxonomy'

const MODULE_BY_RULE_FAMILY: Readonly<Record<RuleFamily, string>> = {
  schema: '统一 schema 构造器（SEO helper/composable）',
  canonical: '统一 canonical 生成器 + Head 输出入口',
  social: '统一社交 meta 生成器',
  content: '页面模板主内容区 + SEO metadata builder',
  media: '图片组件封装层（Image/Card/Banner）',
  i18n: '多语言链接生成器（canonical/hreflang 同源）',
  index: 'robots 与响应头统一策略',
  cwv: '渲染性能基线（首屏脚本与缓存层）',
  default: '统一 SEO 入口（helper/composable/generateMetadata）',
}

export function moduleByRule(ruleId: string): string {
  const family = resolveRuleFamily(ruleId)
  return MODULE_BY_RULE_FAMILY[family]
}
