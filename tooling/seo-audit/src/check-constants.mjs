export const DEFAULT_CHECK_USER_AGENT = 'SeoCheckBot/1.0 (+https://example.com/seo-audit)'

export const RULE_FIX = {
  'SEO-CONTRACT-001': '补全 title，建议采用模板化且包含核心关键词。',
  'SEO-CONTRACT-002': '补全 canonical，确保每页唯一主索引地址。',
  'SEO-CONTRACT-003': '补全 description，优先覆盖索引页。',
  'SEO-CONTRACT-004': '统一 robots 生成逻辑，移除 index/noindex 冲突。',
  'SEO-CONTRACT-005': '修正规范 pageType 枚举，避免自定义值直出。',
  'SEO-CANONICAL-001': 'canonical 改成绝对 URL（含协议与域名）。',
  'SEO-CANONICAL-002': '清理 canonical 中的 utm_/spm/from 等追踪参数。',
  'SEO-SCHEMA-001': '为索引页补齐 schema（按页面类型输出）。',
  'SEO-SCHEMA-002': '每条 schema 必须包含 @context 与 @type。',
  'SEO-SCHEMA-004': '@context 固定为 https://schema.org。',
  'SEO-SCHEMA-005': '确保 schema @type 与 pageType 匹配。',
  'SEO-RENDER-001': '关键 SEO 标签必须 SSR/prerender 可见。',
  'SEO-GATE-001': '先清零 P0 再发布。',
  'SEO-GATE-002': '持续清理失败页，确保 passRate 达到阈值。',
}
