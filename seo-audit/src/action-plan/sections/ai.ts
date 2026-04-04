import { AI_EXECUTION_GUIDE_COMMAND } from '../../ai-remediation'
import {
  createBulletList,
  createCodeBlock,
  createHeading,
  createParagraph,
} from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderAiSection(context: ActionPlanContext): Content[] {
  const nodes: Content[] = [createHeading(2, 'AI 执行（可选）')]
  const aiRemediation = context.input.aiRemediation

  if (aiRemediation?.enabled && aiRemediation.attempted && aiRemediation.error) {
    nodes.push(createBulletList([
      `AI 生成失败: ${aiRemediation.error}`,
      '先按上面的规则级执行手册落地修复，再处理 AI 依赖或模型配置。',
    ]))
    return nodes
  }

  if (aiRemediation?.enabled && aiRemediation.items.length > 0) {
    nodes.push(createBulletList([`已启用模型: ${aiRemediation.model || 'ai-model'}`]))

    for (const item of aiRemediation.items) {
      nodes.push(createHeading(3, item.ruleId))
      const itemBullets = [`AI 执行摘要: ${item.summary}`]

      if (item.fileHints.length > 0)
        itemBullets.push(`文件建议: ${item.fileHints.join(', ')}`)

      nodes.push(createBulletList(itemBullets))
      nodes.push(createParagraph('AI Patch:'))
      nodes.push(createCodeBlock('diff', item.patch.trim() || '# empty patch'))
      nodes.push(createParagraph('AI 验收:'))
      nodes.push(createBulletList(item.acceptance))
    }
    return nodes
  }

  if (context.input.showAiGuide) {
    nodes.push(createBulletList([
      `启用方式: \`${AI_EXECUTION_GUIDE_COMMAND}\``,
      '环境变量: `OPENAI_API_KEY`',
    ]))
  }

  return nodes
}
