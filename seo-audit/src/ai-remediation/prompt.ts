import type { RuleContext } from './context'

export const AI_SYSTEM_PROMPT = [
  '你是 SEO 平台修复工程师。',
  '输出必须是可执行的改动，不要给泛泛建议。',
  '每条规则提供文件改动方向、可复制补丁文本、验收标准。',
  '保持模块化：统一 SEO helper、页面模板、网关策略三层边界清晰。',
].join('\n')

export function buildAiRemediationUserPrompt(context: RuleContext[]): string {
  return [
    '基于以下审计上下文，生成可执行修复条目：',
    JSON.stringify(context, null, 2),
  ].join('\n')
}
